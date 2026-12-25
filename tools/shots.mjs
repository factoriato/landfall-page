// Captures the app screenshots used by the site, from the app's local demo mode (seeded demo data only).
//
// Usage:
//   1. In the app repository, start the dev server in local demo mode (no account, seeded demo project), with any
//      Firebase variables blanked so it never talks to a backend:
//        VITE_FIREBASE_API_KEY= VITE_FIREBASE_PROJECT_ID= npx vite --port 1439 --strictPort
//   2. From this repository:
//        node tools/shots.mjs http://localhost:1439            # every shot, light and dark
//        node tools/shots.mjs http://localhost:1439 --only board
//        options: --chrome <path to Chrome>, --out <dir> (default tools/raw)
//   3. python3 tools/build_images.py                          # crops, resizes, writes assets/ and store/
//
// Each run uses a fresh, throwaway Chrome profile, so the app starts from its seed: one demo project with the
// four fictional members. Before any capture, prepare() adjusts that throwaway copy:
//   - One seeded task title names another product. It is renamed through the app's task panel, like a person would;
//     that edit also makes the demo save its data to localStorage.
//   - The seed has no attachments. Three fictional Drive files are written onto one task in that saved copy.
// The attachments shot also stands in a no-op Drive provider (set through the app's own module, in the page only), so
// the panel shows what a signed-in person sees instead of the browser demo's "Sign in with Google" box.
// Every capture is checked: it fails if the previous name appears anywhere in the page's text. Window 1300x820 CSS px at device scale factor 2.
// The page gets the app's own "tauri" class, so it lays out like the desktop window (room for the traffic lights,
// which the site draws in CSS). Writes <name>-<light|dark>.png plus manifest.json with crop rectangles in CSS px.
// Needs Node 22+ (global WebSocket) and Google Chrome.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
const base = (args.find((a) => /^https?:\/\//.test(a)) ?? "").replace(/\/$/, "");
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const CHROME = opt("--chrome") ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = opt("--out") ?? new URL("./raw/", import.meta.url).pathname;
if (!base) {
  console.error("usage: node tools/shots.mjs <dev server URL> [--only name] [--chrome path] [--out dir]");
  process.exit(1);
}
const W = 1300;
const H = 820;
// The app's previous name, written in two parts so this repository never contains it.
const PREVIOUS_NAME = ["Ca", "irn"].join("");
const KEY = "LND"; // the demo project's task key in the app's seed
const ATTACH_TASK = 73; // "Overdue prompt: close or extend the date", in review, Laura, design
const HOUR = 3600000;
/** Fictional files, as the Drive provider records them: each in the Drive of the member who added it. */
const ATTACHMENTS = [
  { name: "Prompt spec.pdf", mimeType: "application/pdf", size: 1_840_000, by: "u-laura", ago: 50 },
  { name: "Mockups v2.png", mimeType: "image/png", size: 3_270_000, by: "u-laura", ago: 49 },
  { name: "Beta feedback.xlsx", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", size: 96_000, by: "u-ana", ago: 30 },
];
// Registers a stand-in Drive provider through the app's module (the same instance the app uses under Vite), then
// reopens the task so the panel renders with it. It never uploads: nothing is clicked in the shot.
const SIGNED_IN = `(async () => {
  const { setAttachmentProvider } = await import("/src/data/attachments.ts");
  setAttachmentProvider({ upload: async () => { throw new Error("not in screenshots"); }, pick: async () => null });
  const { useStore } = await import("/src/store/store.ts");
  const { taskId } = useStore.getState();
  useStore.setState({ taskId: null });
  await new Promise((r) => setTimeout(r, 300));
  useStore.setState({ taskId });
})()`;

// The board remembers its grouping per project, so the grouped shot runs last.
// Crop helpers, evaluated in the page. They return {x, y, w, h} in CSS px.
const RECT = `
  window.__rect = (sel, pad = 0) => {
    const r = document.querySelector(sel).getBoundingClientRect();
    return { x: r.left - pad, y: r.top - pad, w: r.width + 2 * pad, h: r.height + 2 * pad };
  };
  window.__union = (sels, pad = 0) => {
    const rs = sels.map((s) => document.querySelector(s).getBoundingClientRect());
    const x = Math.min(...rs.map((r) => r.left)), y = Math.min(...rs.map((r) => r.top));
    const r = Math.max(...rs.map((r) => r.right)), b = Math.max(...rs.map((r) => r.bottom));
    return { x: x - pad, y: y - pad, w: r - x + 2 * pad, h: b - y + 2 * pad };
  };
  window.__center = (sel) => { const r = document.querySelector(sel).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
`;

/**
 * name: file name. route: hash route. ready: selector that must exist. click: expression giving [x, y] to click first.
 * css: extra CSS for that shot (only to hide states that exist in the browser demo and not in the desktop app).
 * crops: name -> expression giving a rect. The main area starts right of the 210px sidebar.
 */
const SHOTS = [
  { name: "board", route: "board", ready: ".bd-row", crops: { "board-crop": "({ x: 210, y: 0, w: 1090, h: 620 })" } },
  { name: "close", route: "board?dialog=close-milestone", ready: ".ui-dialog", crops: { "close-crop": "__rect('.ui-dialog', 28)" } },
  { name: "planning", route: "milestones?mode=plan", ready: ".ms-wl", crops: { "planning-crop": "({ x: 210, y: 0, w: 1090, h: 640 })" } },
  { name: "backlog", route: "backlog", ready: ".bl-row", crops: { "backlog-crop": "({ x: 210, y: 0, w: 1090, h: 600 })" } },
  { name: "calendar", route: "calendar", ready: ".cal-ev, .cal-empty", crops: { "calendar-crop": "({ x: 210, y: 0, w: 1090, h: 700 })" } },
  // The task panel down to its attachments (added in prepare()), cropped to the panel alone.
  {
    name: "attachments", route: `board?task=${KEY}-${ATTACH_TASK}`, ready: ".tk-atts .tk-att", setup: SIGNED_IN, after: ".tk-att.add:not(.wide)",
    crops: { "attachments-crop": "(() => { const p = __rect('.tk-panel'); const s = document.querySelector('.tk-panel section:has(> .tk-atts)').getBoundingClientRect(); return { x: p.x, y: 0, w: p.w, h: s.bottom + 12 }; })()" },
  },
  {
    name: "picker", route: "board", ready: ".bd-row",
    // Press the dashed "unassigned" marker of the last open row: it opens the assignee picker.
    click: "(() => { const m = [...document.querySelectorAll('.bd-row:not(.fin) .bd-mark')].find((e) => e.querySelector('.ui-av.none')); m.scrollIntoView({ block: 'center' }); const r = m.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()",
    then: ".ui-asg-pop",
    crops: { "picker-crop": "(() => { const p = __rect('.ui-asg-pop'); const x = Math.max(210, p.x - 460); return { x, y: p.y - 230, w: Math.min(1300, p.x + p.w + 40) - x, h: p.h + 270 }; })()" },
  },
  { name: "insights", route: "insights", ready: ".ins-hint", crops: { "insights-crop": "({ x: 210, y: 0, w: 1090, h: 640 })" } },
  { name: "team", route: "insights?tab=team", ready: ".ins-recs", crops: { "team-crop": "({ x: 210, y: 0, w: 1090, h: 640 })" } },
  // Last: grouping by person is remembered for the project, and the other board shots want the default view.
  { name: "board-people", route: "board?group=assignee", ready: ".bd-row", crops: { "people-crop": "({ x: 210, y: 0, w: 1090, h: 640 })" } },
  // Settings › Agents is not captured: in the browser it only says the agent API runs in the desktop app.
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9500 + Math.floor(Math.random() * 400);
const profile = mkdtempSync(join(tmpdir(), "landfall-page-shots-"));
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--window-size=${W},${H}`, `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });

let ws;
let seq = 0;
const pending = new Map();
let errors = [];
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
  return r.result.value;
};
const waitFor = async (sel, ms = 12000) => {
  for (let t = 0; t < ms; t += 200) {
    if (await evaluate(`!!document.querySelector(${JSON.stringify(sel)})`)) return true;
    await sleep(200);
  }
  return false;
};
const click = async ([x, y]) => {
  for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x, y, button: "left", buttons: 1, clickCount: 1 });
};

async function capture(shot, theme) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    errors = [];
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: theme }, { name: "prefers-reduced-motion", value: "reduce" }] });
    await send("Page.navigate", { url: "about:blank" });
    await sleep(150);
    await send("Page.navigate", { url: `${base}/#/${shot.route}` });
    await sleep(1200);
    const ok = await waitFor(shot.ready);
    if (!ok || errors.length) {
      console.warn(`  ${shot.name}-${theme}: not ready (attempt ${attempt})${errors.length ? ": " + errors[0] : ""}`);
      await sleep(3000);
      continue;
    }
    if (shot.setup) {
      await evaluate(shot.setup);
      await sleep(600);
      if (shot.after && !(await waitFor(shot.after, 4000))) {
        console.warn(`  ${shot.name}-${theme}: ${shot.after} did not appear`);
        continue;
      }
    }
    const leak = await evaluate(`(() => {
      const re = new RegExp(${JSON.stringify(PREVIOUS_NAME)}, "i");
      const attrs = [...document.querySelectorAll("[placeholder], [title], [aria-label], img[alt]")].map((e) => [e.getAttribute("placeholder"), e.getAttribute("title"), e.getAttribute("aria-label"), e.getAttribute("alt")].join(" "));
      return [document.body.innerText, ...attrs].find((t) => re.test(t))?.slice(0, 120) ?? null;
    })()`);
    if (leak) throw new Error(`${shot.name}-${theme}: the previous product name is on screen: ${leak}`);
    await evaluate(`(async () => {
      document.documentElement.classList.add("tauri");
      const s = document.createElement("style");
      s.textContent = "*, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important; }" + ${JSON.stringify(shot.css ?? "")};
      document.head.append(s);
      document.activeElement?.blur();
      ${RECT}
      await new Promise((r) => setTimeout(r, 500));
    })()`);
    if (shot.click) {
      await click(await evaluate(shot.click));
      await sleep(500);
      if (shot.then && !(await waitFor(shot.then, 4000))) {
        console.warn(`  ${shot.name}-${theme}: ${shot.then} did not appear`);
        continue;
      }
      // Park the pointer on the sidebar's empty space so no row shows a hover state.
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 105, y: 760 });
      await sleep(800);
    }
    const crops = {};
    for (const [name, expr] of Object.entries(shot.crops)) {
      const r = await evaluate(expr);
      const x = Math.max(0, Math.round(r.x)), y = Math.max(0, Math.round(r.y));
      crops[name] = { x, y, w: Math.min(W - x, Math.round(r.w)), h: Math.min(H - y, Math.round(r.h)) };
    }
    const { data } = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(join(OUT, `${shot.name}-${theme}.png`), Buffer.from(data, "base64"));
    console.log(`${shot.name}-${theme}.png`);
    return crops;
  }
  throw new Error(`${shot.name}-${theme}: gave up`);
}

/** Renames the seeded task that names another product, through the task panel, as a person would. */
async function renameTask() {
  await send("Page.navigate", { url: `${base}/#/backlog?task=${KEY}-109` });
  await sleep(1200);
  if (!(await waitFor(".tk-panel textarea.tk-title"))) throw new Error("prepare: the task panel did not open");
  const title = await evaluate(`(() => { const t = document.querySelector(".tk-panel textarea.tk-title"); t.focus(); t.select(); return t.value; })()`);
  if (!/Trello/.test(title)) throw new Error(`prepare: unexpected task ${KEY}-109: ${title}`);
  await send("Input.insertText", { text: "Import boards from a CSV file" });
  for (const type of ["keyDown", "keyUp"]) await send("Input.dispatchKeyEvent", { type, key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
  await sleep(800);
}

/** Writes ATTACHMENTS onto the task in the demo's saved data (localStorage), then reloads so the app reads them. */
async function addAttachments() {
  const count = await evaluate(`(() => {
    const db = JSON.parse(localStorage.getItem("landfall.local.v1"));
    const data = Object.values(db.projects).find((d) => d.project.key === ${JSON.stringify(KEY)});
    const task = Object.values(data.tasks).find((t) => t.number === ${ATTACH_TASK});
    task.attachments = ${JSON.stringify(ATTACHMENTS)}.map((a, i) => {
      const driveFileId = "demo-file-" + (i + 1);
      return { id: "demo-att-" + (i + 1), name: a.name, mimeType: a.mimeType, size: a.size, driveFileId, url: "https://drive.google.com/file/d/" + driveFileId + "/view", by: a.by, at: Date.now() - a.ago * ${HOUR} };
    });
    localStorage.setItem("landfall.local.v1", JSON.stringify(db));
    return task.attachments.length;
  })()`);
  if (count !== ATTACHMENTS.length) throw new Error("prepare: the attachments were not saved");
  await send("Page.navigate", { url: "about:blank" });
  await sleep(150);
}

async function prepare() {
  await renameTask();
  await addAttachments();
  await send("Page.navigate", { url: `${base}/#/board` });
  await sleep(1500);
  const name = await evaluate(`document.querySelector(".side .proj b")?.textContent`);
  if (name !== "Landfall Desktop") throw new Error(`prepare: unexpected demo project ${name}`);
  console.log("prepared the demo data");
}

mkdirSync(OUT, { recursive: true });
const manifestFile = join(OUT, "manifest.json");
const manifest = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, "utf8")) : {};
try {
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await sleep(150);
    try {
      target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
    } catch {
      // Chrome is still starting.
    }
  }
  if (!target) throw new Error("Chrome did not start");
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text);
    const p = d.id && pending.get(d.id);
    if (!p) return;
    pending.delete(d.id);
    if (d.error) p.reject(new Error(d.error.message));
    else p.resolve(d.result);
  };
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 2, mobile: false });
  await prepare();
  const only = opt("--only");
  for (const shot of SHOTS.filter((s) => !only || s.name === only)) {
    for (const theme of ["light", "dark"]) {
      const crops = await capture(shot, theme);
      for (const [name, rect] of Object.entries(crops)) manifest[`${name}-${theme}`] = { from: `${shot.name}-${theme}.png`, ...rect };
    }
  }
  writeFileSync(manifestFile, JSON.stringify(manifest, null, 2));
} finally {
  try { ws?.close(); } catch { /* already closed */ }
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}
