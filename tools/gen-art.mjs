#!/usr/bin/env node
/* ============================================================
 * tools/gen-art.mjs — 调用生图接口批量出图 / batch image generation
 * 仅开发期使用，游戏运行时不依赖（游戏仍是纯静态、离线可玩）。
 * Dev-only; the game itself never calls any API.
 *
 * 用法 / usage:
 *   node tools/gen-art.mjs --doc                  # 生成 docs/ART_PROMPTS.md
 *   node tools/gen-art.mjs --list                 # 列出全部 id
 *   node tools/gen-art.mjs --dry --only lobby     # 只打印请求，不调用
 *   node tools/gen-art.mjs --only lobby,darkroom --n 2   # 出候选到 art-candidates/<id>/<k>.webp
 *   node tools/gen-art.mjs --group 道具           # 按分组出图
 *   node tools/gen-art.mjs --pick lobby:2         # 把候选 2 转 WebP 放到正式路径（assets/...）
 *   node tools/gen-art.mjs --only bride-photo-done --from bride-photo:1   # 在候选上改图（/images/edits）
 *
 * 环境变量 / env（密钥只放环境变量，不写进仓库）:
 *   IMAGE_API_URL   默认 https://api.openai.com/v1/images/generations（OpenAI 兼容接口）
 *   IMAGE_API_KEY   必填 / required
 *   IMAGE_MODEL     默认 gpt-image-1
 *   SHARP_DIR       可选：装有 sharp 的目录，--pick 时把 PNG 转成 WebP / optional, PNG→WebP on --pick
 * ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { ART, SIZES, STYLE, TALL, fullPrompt, stageToSrcX } from './art-manifest.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CAND = path.join(ROOT, 'art-candidates');
const args = process.argv.slice(2);
const flag = (k) => args.includes('--' + k);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };

const URL_ = process.env.IMAGE_API_URL || 'https://api.openai.com/v1/images/generations';
const KEY = process.env.IMAGE_API_KEY || '';
const MODEL = process.env.IMAGE_MODEL || 'gpt-image-1';

/* ---------------- 文档 / doc ---------------- */
function writeDoc() {
  const groups = [...new Set(ART.map(a => a.group))];
  let md = '# 美术生图清单 / Art prompts\n\n' +
    '> 由 `node tools/gen-art.mjs --doc` 从 `tools/art-manifest.mjs` 生成，请改清单而不是改本文件。\n\n' +
    '## 规格\n\n' +
    '- 舞台固定 **9:16 竖屏**。场景图按 1024×1536（2:3）生成，显示时居中裁掉左右各约 7.8%，所以重要物件都在中间 84% 宽度内。\n' +
    '- **实测（2026-12，gpt-image-2.5）**：接口不严格按 size 出图。竖版场景实际返回 941×1672（9:16），舞台整图显示、不裁切，' +
    '`js/scene.js` 热点按成图实测坐标；所以竖版场景提示词里会再强调 9:16。PNG 由 `--pick` 转 WebP。' +
    '`--from <id>:<k>` 走 `/images/edits`，`size=auto` 保持原图比例（补脸前后两张照片靠它对齐）。\n' +
    '- 立绘、道具、印章用**透明背景**；场景与底纹不透明。全部输出 WebP。\n' +
    '- 画面里**不出现任何文字**：灯下的「生/死/归」、价目表、妆容图、铭牌等文字都由游戏用 CSS 叠加，避免生图写错字。\n' +
    '- 提示词只描述画风特征，不写任何现有游戏名，保证原创。\n\n' +
    '## 统一画风\n\n中式民俗恐怖、2D 手绘、干净墨线 + 柔和赛璐璐上色、炭灰/棕褐/旧宣纸低饱和色调配少量朱红、宣纸颗粒、民国 1930 年代、静而诡、不血腥。\n\n```\n' + STYLE + '\n```\n\n';
  for (const g of groups) {
    md += '## ' + g + '\n\n';
    for (const a of ART.filter(x => x.group === g)) {
      md += `### ${a.title}  \`${a.id}\`\n\n- 输出：\`${a.out}\`（${SIZES[a.size]}${a.transparent ? '，透明背景' : ''}）\n`;
      if (a.layout) {
        md += '- 构图（舞台坐标 x/y %，括号内为源图 x %；对应 `js/scene.js` 热点）：\n\n| 热点 | x | y | 物件 |\n|---|---|---|---|\n' +
          a.layout.map(([id, x, y, d]) => `| ${id} | ${x}（${stageToSrcX(x)}） | ${y} | ${d} |`).join('\n') + '\n';
      }
      md += '\n```\n' + fullPrompt(a) + '\n```\n\n';
    }
  }
  const out = path.join(ROOT, 'docs', 'ART_PROMPTS.md');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, md);
  console.log('wrote', path.relative(ROOT, out));
}

/* ---------------- 调用接口 / call the API ---------------- */
async function generate(a, n) {
  const body = { model: MODEL, prompt: fullPrompt(a), size: SIZES[a.size], n };
  if (MODEL.startsWith('gpt-image')) {
    body.output_format = 'webp';
    body.output_compression = 82;
    body.quality = 'high';
    if (a.transparent) body.background = 'transparent';
  } else {
    body.response_format = 'b64_json';
  }
  // --from <id>:<k>：在已有候选上改图（/images/edits），保证构图一致
  // --from <id>:<k>: edit an existing candidate so framing stays identical
  const from = opt('from');
  if (from) {
    body.size = 'auto'; // 保持输入图比例 / keep the input's aspect ratio
    body.prompt = 'Edit this exact image. Keep the composition, framing, border, aspect ratio, clothing, headdress and background identical; ' +
      'change only what is described next. ' + body.prompt.replace(TALL, '');
  }
  // 近景：从场景正式图截取物件局部作参考，走 /images/edits
  // close-ups: crop the object out of the final scene art and use it as the edit reference
  if ((a.crop || a.base) && !from) body.size = 'auto';
  if (flag('dry')) { console.log(a.id, from ? '(edit from ' + from + ')' : a.crop ? '(crop ' + a.crop.join(',') + ')' : '', JSON.stringify(body, null, 2)); return; }
  if (!KEY) throw new Error('IMAGE_API_KEY 未设置 / not set');
  let res;
  let refImg = null;
  if (from) {
    const [fid, fk] = from.split(':');
    refImg = fs.readFileSync(path.join(CAND, fid, (fk || '1') + '.webp'));
  } else if (a.crop) {
    refImg = await cropRef(a);
  } else if (a.base) {
    // 立绘差分：以正式立绘为底，转 PNG 保留透明 / portrait variant: edit the final portrait (PNG keeps alpha)
    const sharp = await loadSharp();
    const raw = fs.readFileSync(path.join(ROOT, a.base));
    refImg = sharp ? await sharp(raw).png().toBuffer() : raw;
  }
  if (refImg) {
    const img = refImg;
    const type = isWebp(img) ? 'image/webp' : 'image/png';
    const fd = new FormData();
    for (const [k, v] of Object.entries(body)) fd.append(k, String(v));
    fd.append('image', new Blob([img], { type }), 'input.' + type.split('/')[1]);
    res = await fetch(URL_.replace(/\/generations$/, '/edits'), {
      method: 'POST', headers: { Authorization: 'Bearer ' + KEY }, body: fd
    });
  } else {
    res = await fetch(URL_, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
      body: JSON.stringify(body)
    });
  }
  const text = await res.text();
  if (!res.ok) throw new Error(`${a.id}: HTTP ${res.status} ${text.slice(0, 300)}`);
  const data = JSON.parse(text).data || [];
  const dir = path.join(CAND, a.id);
  fs.mkdirSync(dir, { recursive: true });
  let k = fs.readdirSync(dir).length;
  for (const d of data) {
    k += 1;
    const buf = d.b64_json ? Buffer.from(d.b64_json, 'base64')
      : Buffer.from(await (await fetch(d.url)).arrayBuffer());
    const file = path.join(dir, k + '.webp');
    fs.writeFileSync(file, buf);
    console.log('saved', path.relative(ROOT, file), Math.round(buf.length / 1024) + 'KB');
  }
}

/* ---------------- 选定候选 / pick a candidate ---------------- */
// 接口可能忽略 output_format 而返回 PNG；有 sharp 时转成真正的 WebP。
// sharp 不是仓库依赖：可全局装，或用 SHARP_DIR 指向装有 sharp 的目录。
// The API may ignore output_format and return PNG; convert with sharp if available.
async function loadSharp() {
  try { return (await import('sharp')).default; } catch {}
  if (process.env.SHARP_DIR) {
    try { return createRequire(path.join(path.resolve(process.env.SHARP_DIR), 'x.js'))('sharp'); } catch {}
  }
  return null;
}
const isWebp = (buf) => buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP';

/** 近景参考图：按 crop 从场景图截取并放大到长边 1024 / close-up reference crop, long side 1024 */
async function cropRef(a) {
  const sharp = await loadSharp();
  if (!sharp) throw new Error(a.id + ': 近景需要 sharp（设 SHARP_DIR）/ close-ups need sharp');
  const [scene, cx, cy, w, ratio] = a.crop;
  const src = ART.find(x => x.id === scene);
  const file = path.join(ROOT, src.out);
  const meta = await sharp(file).metadata();
  const cw = Math.round(meta.width * w / 100);
  const ch = Math.round(cw / ratio);
  const left = Math.max(0, Math.min(meta.width - cw, Math.round(meta.width * cx / 100 - cw / 2)));
  const top = Math.max(0, Math.min(meta.height - ch, Math.round(meta.height * cy / 100 - ch / 2)));
  return sharp(file).extract({ left, top, width: Math.min(cw, meta.width), height: Math.min(ch, meta.height) })
    .resize({ width: 1024, height: 1024, fit: 'inside' }).png().toBuffer();
}

async function pick(spec) {
  const [id, k] = spec.split(':');
  const a = ART.find(x => x.id === id);
  if (!a) throw new Error('unknown id ' + id);
  const src = path.join(CAND, id, (k || '1') + '.webp');
  const dst = path.join(ROOT, a.out);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  const buf = fs.readFileSync(src);
  const sharp = isWebp(buf) ? null : await loadSharp();
  if (sharp) {
    await sharp(buf).webp({ quality: 82, alphaQuality: 90, effort: 5 }).toFile(dst);
  } else {
    if (!isWebp(buf)) console.warn('WARN 源图不是 WebP 且未找到 sharp，原样拷贝 / not WebP and no sharp, copying as-is');
    fs.copyFileSync(src, dst);
  }
  console.log('picked', path.relative(ROOT, src), '→', a.out, Math.round(fs.statSync(dst).size / 1024) + 'KB');
}

/* ---------------- main ---------------- */
(async () => {
  if (flag('doc')) return writeDoc();
  if (flag('list')) return ART.forEach(a => console.log(a.id.padEnd(20), a.group, a.title));
  if (opt('pick')) { for (const s of opt('pick').split(',')) await pick(s); return; }
  const only = opt('only') ? opt('only').split(',') : null;
  const group = opt('group');
  const n = Number(opt('n', 1));
  const list = ART.filter(a => (!only || only.includes(a.id)) && (!group || a.group === group));
  if (!list.length) { console.error('nothing selected (--only / --group / --list)'); process.exit(1); }
  // 逐张串行，失败不中断其它 / sequential; one failure doesn't stop the rest
  for (const a of list) {
    try { await generate(a, n); } catch (e) { console.error('FAIL', e.message); process.exitCode = 1; }
  }
})();
