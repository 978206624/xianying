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
 *   node tools/gen-art.mjs --pick lobby:2         # 把候选 2 拷到正式路径（assets/...）
 *
 * 环境变量 / env（密钥只放环境变量，不写进仓库）:
 *   IMAGE_API_URL   默认 https://api.openai.com/v1/images/generations（OpenAI 兼容接口）
 *   IMAGE_API_KEY   必填 / required
 *   IMAGE_MODEL     默认 gpt-image-1
 * ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ART, SIZES, STYLE, fullPrompt, stageToSrcX } from './art-manifest.mjs';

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
  if (flag('dry')) { console.log(a.id, JSON.stringify(body, null, 2)); return; }
  if (!KEY) throw new Error('IMAGE_API_KEY 未设置 / not set');
  const res = await fetch(URL_, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
    body: JSON.stringify(body)
  });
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
function pick(spec) {
  const [id, k] = spec.split(':');
  const a = ART.find(x => x.id === id);
  if (!a) throw new Error('unknown id ' + id);
  const src = path.join(CAND, id, (k || '1') + '.webp');
  const dst = path.join(ROOT, a.out);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  console.log('picked', path.relative(ROOT, src), '→', a.out);
}

/* ---------------- main ---------------- */
(async () => {
  if (flag('doc')) return writeDoc();
  if (flag('list')) return ART.forEach(a => console.log(a.id.padEnd(20), a.group, a.title));
  if (opt('pick')) return opt('pick').split(',').forEach(pick);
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
