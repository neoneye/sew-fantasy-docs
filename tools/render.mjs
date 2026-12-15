// Renders what the garment pages show, on this Mac, with Chrome and the real graphics card:
//   - for every garment, its picture worn on the mannequin and the app's own report of it (pieces, steps, machines,
//     how much of each cloth to buy), from the page itself;
//   - for every fabric a garment is made of (a cloth with its print and colour), a short loop of it hanging in folds and
//     turning in the light, encoded with ffmpeg.
// Only what is new or has changed is written again, so running it twice changes nothing.
//
//   node tools/render.mjs [path to sew-fantasy, default ../sew-fantasy] [--all] [--only=id,id] [--no-loops]
//
// Writes docs/media/garments/<id>.jpg, docs/media/fabrics/<fabric>.mp4 and .jpg, tools/data/garments/<id>.json and
// tools/data/render.json (the fingerprints). Then run tools/pages.mjs to write the pages.
import { spawn, execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const here = resolve(fileURLToPath(import.meta.url), "../..");
const args = process.argv.slice(2), flag = k => args.includes(`--${k}`), opt = k => (args.find(a => a.startsWith(`--${k}=`)) || "").split("=")[1];
const APP = resolve(args.find(a => !a.startsWith("--")) || join(here, "../sew-fantasy"));
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
// Bump to render everything again after changing how pictures or loops are made.
const PICTURE_VERSION = 1, LOOP_VERSION = 2;   // 2: limited-range BT.709, as players expect
const PICTURE = { w: 900, h: 1200, params: "backdrop=slate" }, LOOP = { size: 512, frames: 72, fps: 24 };

const out = p => join(here, p);
for (const d of ["docs/media/garments", "docs/media/fabrics", "tools/data/garments"]) mkdirSync(out(d), { recursive: true });
const manifestPath = out("tools/data/render.json");
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : { garments: {}, fabrics: {} };
const saveManifest = () => writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + "\n");

// the page, joined from its parts, served from a folder of its own
const tmp = mkdtempSync(join(tmpdir(), "sf-render-"));
const { assemble } = await import(pathToFileURL(join(APP, "assemble.mjs")));
const html = assemble();
const SF = new Function(html.match(/<script id="shared-code">([\s\S]*?)<\/script>/)[1] + ";return SF")();
const server = createServer((req, res) => { res.writeHead(200, { "content-type": "text/html; charset=utf-8" }); res.end(html); });
await new Promise(r => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}/`;

// Chrome, driven over its DevTools protocol. After a hundred or so pages of WebGL a headless Chrome can die; when it did, the calls
// waiting on it never settled and node, with nothing left to do, quit at once with code 0, as if it had finished. So Chrome is started
// afresh every so often, a lost connection fails every call waiting on it, and each call has a time limit.
let chrome, ws, sessionId, nextId = 1, run = 0;
const waiting = new Map();
const fail = why => { for (const [id, w] of waiting) { waiting.delete(id); w.no(new Error(why)); } };
const send = (method, params = {}, sid) => new Promise((ok, no) => {
  if (!ws || ws.readyState !== 1) return no(new Error("Chrome is not connected"));
  const id = nextId++, t = setTimeout(() => { waiting.delete(id); no(new Error(`${method}: no answer in 120 s`)); }, 120000);
  waiting.set(id, { ok: v => { clearTimeout(t); ok(v); }, no: e => { clearTimeout(t); no(e); } }); ws.send(JSON.stringify({ id, method, params, sessionId: sid }));
});
const S = (method, params) => send(method, params, sessionId);
async function stopChrome() {
  const c = chrome; chrome = null; if (ws) { ws.onclose = null; ws.close(); ws = null; } fail("Chrome was stopped");
  if (c && c.exitCode === null) { const gone = new Promise(r => c.once("exit", r)); c.kill(); await gone; }
}
async function startChrome() {
  await stopChrome();
  const c = chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${join(tmp, "chrome" + run++)}`, "--window-size=1200,900", "--hide-scrollbars", "--no-first-run", "--no-default-browser-check", "--mute-audio", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsURL = await new Promise((ok, no) => { let buf = ""; c.stderr.on("data", d => { buf += d; const m = buf.match(/DevTools listening on (ws:\/\/\S+)/); if (m) ok(m[1]); }); c.on("exit", code => no(new Error(`Chrome exited (${code})`))); });
  c.on("exit", code => { if (chrome === c) { chrome = null; fail(`Chrome exited (${code})`); } });
  const w = ws = new WebSocket(wsURL);
  await new Promise((ok, no) => { w.onopen = ok; w.onerror = no; });
  w.onmessage = e => { const m = JSON.parse(e.data); if (m.id && waiting.has(m.id)) { const x = waiting.get(m.id); waiting.delete(m.id); m.error ? x.no(new Error(m.error.message)) : x.ok(m.result); } };
  w.onclose = () => { if (ws === w) { ws = null; fail("the connection to Chrome closed"); } };
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  ({ sessionId } = await send("Target.attachToTarget", { targetId, flatten: true }));
  await S("Page.enable"); await S("Runtime.enable");
}
// should node find itself with nothing to do before the end, say so and fail
let finished = false;
process.on("exit", () => { if (chrome && chrome.exitCode === null) chrome.kill(); if (!finished) { console.error("\nrender.mjs stopped before the end"); process.exitCode = 1; } });   // and leave no Chrome behind
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { if (chrome && chrome.exitCode === null) chrome.kill(); process.exit(1); });
await startChrome();
async function evaluate(expression) {
  const r = await S("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception && r.exceptionDetails.exception.description) || r.exceptionDetails.text);
  return r.result.value;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function open(query) {
  await S("Page.navigate", { url: base + "?" + query });
  for (let t = 0; t < 600; t++) {
    await sleep(100);
    const st = await evaluate(`({ title: document.title, err: (document.getElementById('err') || {}).textContent || '' })`).catch(e => { if (!ws) throw e; return null; });   // a page still loading may not answer; a Chrome that is gone never will
    if (st && st.err) throw new Error(st.err);
    if (st && st.title === "ready") return;
  }
  throw new Error(`timed out: ${query}`);
}
const dataURL = (u, file) => writeFileSync(file, Buffer.from(u.slice(u.indexOf(",") + 1), "base64"));
const slug = f => `${f.cloth}-${f.print}-${String(f.colour).replace("#", "")}`.toLowerCase();

// garments
const only = opt("only") ? opt("only").split(",") : null;
const ids = Object.keys(SF.GARMENTS).filter(id => !only || only.includes(id));
const fabrics = new Map();
let drawn = 0;
const RESTART = 40;
async function garment(i, id) {
  await open(`still&stage=finished&g=${id}&${PICTURE.params}`);
  const R = await evaluate(`(() => {
    const D = __sf.docModel(), g = __sf.garment;
    let h = 2166136261; const mix = x => { h = Math.imul(h ^ (x | 0), 16777619) >>> 0; };
    for (const p of g.pieces) for (const a of [p.pos, p.flat]) if (a) for (let k = 0; k < a.length; k += 5) mix(Math.round(a[k] * 100));
    const fabrics = __sf.garmentFabrics();
    for (const f of fabrics) for (const ch of f.cloth + f.print + f.colour) mix(ch.charCodeAt(0));
    return { id: D.id, figure: D.figure, glance: D.glance, notions: D.notions,
      machines: D.machines.map(m => ({ name: m.name, stitch: m.stitch })),
      steps: D.steps.map(s => ({ name: s.name, machine: s.machine })),
      pieces: D.pieces.map(p => ({ name: p.name, cloth: p.cloth })),
      cloths: D.cloths.map(c => ({ text: c.text, cid: c.cid, colour: c.colour, kind: c.kind, weight: c.weight, stretch: c.stretch, note: c.note, main: c.main, buy: c.buy, width: c.width, small: c.small, hide: c.hide, skin: c.skin, area: Math.round(c.area), buyText: c.buyText, ids: c.ids })),
      fabrics, fp: h.toString(16) };
  })()`);
  const fp = `${PICTURE_VERSION}:${R.fp}`, pic = out(`docs/media/garments/${id}.jpg`);
  R.fabrics = R.fabrics.map(f => ({ ...f, slug: slug(f) }));
  for (const f of R.fabrics) if (!fabrics.has(f.slug)) fabrics.set(f.slug, f);
  writeFileSync(out(`tools/data/garments/${id}.json`), JSON.stringify(R, null, 1) + "\n");
  if (flag("all") || manifest.garments[id] !== fp || !existsSync(pic)) {
    dataURL(await evaluate(`__sf.exportURL(${PICTURE.w}, ${PICTURE.h}, 'image/jpeg')`), pic);
    manifest.garments[id] = fp; drawn++; saveManifest();
  }
}
for (const [i, id] of ids.entries()) {
  if (i > 0 && i % RESTART === 0) await startChrome();
  try { await garment(i, id); }
  catch (e) { process.stdout.write(`\n${id}: ${e.message}; starting Chrome again\n`); await startChrome(); await garment(i, id); }
  process.stdout.write(`\rgarments ${i + 1}/${ids.length}, ${drawn} drawn   `);
}
console.log();

// fabric loops, a fresh page now and then so textures and swatches do not pile up
if (!flag("no-loops")) {
  const list = [...fabrics.values()];
  let made = 0, opened = 0;
  for (const [i, f] of list.entries()) {
    const key = JSON.stringify({ v: LOOP_VERSION, f: [f.cloth, f.print, f.colour], c: SF.CLOTHS[f.cloth] || null, p: SF.PRINTS[f.print] || null });
    let h = 2166136261; for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    const fp = h.toString(16), mp4 = out(`docs/media/fabrics/${f.slug}.mp4`), poster = out(`docs/media/fabrics/${f.slug}.jpg`);
    if (!flag("all") && manifest.fabrics[f.slug] === fp && existsSync(mp4) && existsSync(poster)) continue;
    if (opened++ % 30 === 0) await open("still&stage=studio");
    const dir = join(tmp, "frames", f.slug); mkdirSync(dir, { recursive: true });
    const fab = JSON.stringify({ cloth: f.cloth, print: f.print, colour: f.colour });
    for (let k = 0; k < LOOP.frames; k++) dataURL(await evaluate(`__sf.swatchURL(${fab}, ${k / LOOP.frames}, ${LOOP.size}, 'image/jpeg')`), join(dir, `f${String(k).padStart(3, "0")}.jpg`));
    dataURL(await evaluate(`__sf.swatchURL(${fab}, 0.25, ${LOOP.size}, 'image/jpeg')`), poster);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(LOOP.fps), "-i", join(dir, "f%03d.jpg"), "-vf", "scale=out_range=tv:out_color_matrix=bt709,format=yuv420p", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-crf", "27", "-preset", "slow", "-movflags", "+faststart", "-an", mp4]);
    rmSync(dir, { recursive: true, force: true });
    manifest.fabrics[f.slug] = fp; made++; saveManifest();
    process.stdout.write(`\rfabrics ${i + 1}/${list.length}, ${made} made   `);
  }
  console.log(`\nfabrics: ${list.length} in use, ${made} made`);
}

await stopChrome(); server.close(); finished = true;
rmSync(tmp, { recursive: true, force: true, maxRetries: 5 });
