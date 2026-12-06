import fs from "node:fs";
import path from "node:path";

const PORT = 9222;
const url = process.argv[2];
const w = Number(process.argv[3] || 1920);
const h = Number(process.argv[4] || 1080);
const fps = Number(process.argv[5] || 30);
const outDir = process.argv[6];
const preview = process.argv[7] === "preview";

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
const page = list.find((i) => i.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.addEventListener("open", r); ws.addEventListener("error", j); });
let id = 0; const pending = new Map();
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result); }
});
const send = (method, params = {}) => { const i = ++id; ws.send(JSON.stringify({ id: i, method, params })); return new Promise((res, rej) => pending.set(i, { resolve: res, reject: rej })); };
const evaluate = async (e) => (await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result?.value;

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url });
for (let i = 0; i < 60; i++) {
  const ready = await evaluate("!!window.__ready");
  if (ready) break;
  await new Promise((r) => setTimeout(r, 250));
}
const dur = await evaluate("window.__duration");
await new Promise((r) => setTimeout(r, 400));

const total = preview ? 12 : Math.round(dur * fps);
for (let i = 0; i < total; i++) {
  const t = preview ? (i / (total - 1)) * dur : i / fps;
  await evaluate(`window.__seek(${t.toFixed(3)})`);
  const shot = await send("Page.captureScreenshot", { format: "png", fromSurface: true, optimizeForSpeed: true });
  fs.writeFileSync(path.join(outDir, `f${String(i).padStart(5, "0")}.png`), Buffer.from(shot.data, "base64"));
  if (i % 60 === 0) process.stderr.write(`${i}/${total}\n`);
}
console.log(JSON.stringify({ total, dur }));
ws.close();
process.exit(0);
