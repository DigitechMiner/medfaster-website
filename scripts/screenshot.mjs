// Section and full-page screenshots with headless Chrome (no extra packages), used
// for the before/after evidence in docs/CHANGE_LOG.md.
// Usage: node scripts/screenshot.mjs jobs.json
//   jobs: [{ "url": "...", "out": "file.png", "text": "heading text of the section" }]
//   Without "text" or "selector" the whole page is captured.
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const jobs = JSON.parse(readFileSync(process.argv[2], "utf8"));
const port = 9333;
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
  "--headless=new", `--remote-debugging-port=${port}`, "--hide-scrollbars", "--no-first-run",
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "shot-"))}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) { await sleep(200); try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {} }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expr) => (await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send("Page.enable"); await send("Runtime.enable");
for (const job of jobs) {
  const width = job.width ?? 1440;
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
  await send("Page.navigate", { url: job.url });
  await sleep(job.wait ?? 6000);
  // hide the Series A popup and any dialog, then scroll through the page so lazy images and count-ups load
  await evaluate(`(async()=>{document.querySelectorAll('[role=dialog]').forEach(d=>d.remove());
    const st=document.createElement('style');st.textContent='[role=dialog],[data-radix-portal],nextjs-portal{display:none!important}';document.head.appendChild(st);
    for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}
    window.scrollTo(0,0);await new Promise(r=>setTimeout(r,1500));})()`);
  let clip;
  if (job.text || job.selector) {
    clip = await evaluate(`(()=>{let el=${job.selector ? `document.querySelector(${JSON.stringify(job.selector)})` : "null"};
      if(!el){el=[...document.querySelectorAll('h1,h2,h3')].find(h=>h.textContent.includes(${JSON.stringify(job.text ?? "")}));}
      if(!el)return null; el=el.closest('section')||el; const r=el.getBoundingClientRect();
      return {x:0,y:r.top+window.scrollY-24,width:${width},height:r.height+48,scale:1};})()`);
    if (!clip) { console.log("NOT FOUND", job.out); continue; }
  } else {
    const h = await evaluate("document.documentElement.scrollHeight");
    clip = { x: 0, y: 0, width, height: Math.min(h, 16000), scale: 1 };
  }
  const shot = await send("Page.captureScreenshot", { format: "png", clip, captureBeyondViewport: true });
  writeFileSync(job.out, Buffer.from(shot.result.data, "base64"));
  console.log("saved", job.out, Math.round(clip.height));
}
ws.close(); chrome.kill();
