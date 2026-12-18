// Exports landfall-icon.svg to PNG sizes with headless Chrome: node icon-proposal/render.mjs
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const HERE = new URL("./", import.meta.url).pathname;
const sizes = [1024, 512, 180, 64, 32];
const port = 9990 + Math.floor(Math.random() * 9);
const profile = mkdtempSync(join(tmpdir(), "landfall-icon-"));
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, seq = 0; const pending = new Map();
const send = (method, params = {}) => new Promise((res, rej) => { const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
try {
  let t; for (let i = 0; i < 60 && !t; i++) { await sleep(150); try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === "page"); } catch {} }
  ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (m) => { const d = JSON.parse(m.data); const p = d.id && pending.get(d.id); if (p) { pending.delete(d.id); d.error ? p.rej(new Error(d.error.message)) : p.res(d.result); } };
  await send("Page.enable");
  await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
  for (const s of sizes) {
    await send("Emulation.setDeviceMetricsOverride", { width: s, height: s, deviceScaleFactor: 1, mobile: false });
    const page = join(profile, "icon.html");
    writeFileSync(page, `<html><body style="margin:0;background:transparent"><img src="file://${HERE}landfall-icon.svg" width="${s}" height="${s}" style="display:block"></body></html>`);
    await send("Page.navigate", { url: `file://${page}` });
    await sleep(400);
    const { data } = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: s, height: s, scale: 1 } });
    writeFileSync(join(HERE, `landfall-icon-${s}.png`), Buffer.from(data, "base64"));
    console.log(`landfall-icon-${s}.png`);
  }
} finally { try { ws?.close(); } catch {} chrome.kill(); await sleep(200); rmSync(profile, { recursive: true, force: true }); }
