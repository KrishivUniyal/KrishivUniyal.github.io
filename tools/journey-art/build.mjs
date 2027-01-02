// node build.mjs <path to the anidoodle skill> [layers, e.g. main,far]  (needs esbuild, playwright and cwebp or ffmpeg)
import fs from "fs"; import path from "path"; import { createRequire } from "module"; import { execFileSync } from "child_process";
const req = createRequire(process.env.MODS || import.meta.url), here = import.meta.dirname, [, , skill, only = "sky,far,mid,main"] = process.argv, out = path.resolve(here, "../../img/journey"); fs.mkdirSync(out, { recursive: true });
const DL = only.startsWith("d-"); // "d-main,d-far,..." paints the Delhi trial from delhi.ts
const js = fs.readFileSync(path.join(here, "../../js/journey.js"), "utf8"), cut = (a, b) => js.slice(js.indexOf(a), js.indexOf(b)), N = (js.match(/^ \{d:/gm) || []).length;
const GEO = DL ? new Function(fs.readFileSync(path.join(here, "../../js/journey-delhi-geo.js"), "utf8") + ";return JDGEO()")() : new Function(`const STOPS=Array(${N}).fill(0),N=${N},H=700,GAP=${js.match(/GAP=(\d+)/)[1]},X0=${js.match(/X0=(\d+)/)[1]};let W;` + cut("// uneven peaks", "const RL=[0]") + "return {route,pos,valleys,W}")();
const b = await req("esbuild").build({ entryPoints: [path.join(here, DL ? "delhi.ts" : "art.ts")], bundle: true, write: false, format: "iife", plugins: [{ name: "a", setup(x) { x.onResolve({ filter: /^ANIDOODLE/ }, (a) => ({ path: a.path.replace("ANIDOODLE", fs.realpathSync(skill)) + ".ts" })); } }] });
const br = await req("playwright").chromium.launch(), K = { sky: .7, far: 1.1, mid: 1.1, main: 1.5, "d-main": 1.4, "d-far": 1, "d-mid": 1, "d-plain": .8, "d-bus": 2, "d-train": 2, "d-bus0": 2, "d-train0": 2 }, TILE = 1200;
await Promise.all(only.split(",").map(async (n) => {
  const p = await br.newPage(); p.on("pageerror", (e) => console.log("ERR", e.message)); await p.setContent("<body>"); await p.evaluate(`window.GEO=${JSON.stringify(GEO)}`); await p.addScriptTag({ content: b.outputFiles[0].text });
  const parts = await p.evaluate(([n, k, T]) => { const e = ART[n](k), o = [], t = n.endsWith("main") ? T * k : e.width; for (let x = 0; x < e.width; x += t) { const c = document.createElement("canvas"); c.width = Math.min(t, e.width - x); c.height = e.height; c.getContext("2d").drawImage(e, -x, 0); o.push(c.toDataURL("image/webp", n === "sky" ? .96 : .86)); } return o; }, [n, K[n], TILE]);
  parts.forEach((u, i) => { const f = path.join(out, n + (n.endsWith("main") ? i : "") + ".webp"); fs.writeFileSync(f, Buffer.from(u.split(",")[1], "base64")); console.log(path.basename(f), (fs.statSync(f).size / 1024 | 0) + "KB"); });
}));
await br.close();
