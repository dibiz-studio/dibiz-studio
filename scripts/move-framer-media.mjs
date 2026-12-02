// One-time move: downloads every image/video the site still loads from the old Framer site
// (framerusercontent.com) into public/media/, then points the code at the local copy.
// Run by .github/workflows/move-framer-media.yml (GitHub has internet access; nothing to install).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOTS = ["app", "components", "lib", "content"];
const EXT = /\.(tsx?|jsx?|mdx?|css|json)$/;
const URL_RE = /https:\/\/framerusercontent\.com\/(?:images|assets)\/[A-Za-z0-9_-]+\.(?:png|jpe?g|webp|gif|svg|mp4|webm|mov)(?:\?[^"'`\s)]*)?/g;
const MOCK = process.env.MOCK === "1"; // test mode: no network, writes placeholder files

const files = [];
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (EXT.test(n)) files.push(p);
  }
};
ROOTS.filter((r) => existsSync(r)).forEach(walk);

const urls = new Set();
for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(URL_RE)) urls.add(m[0]);
console.log(`Found ${urls.size} Framer URLs in ${files.length} files`);
if (!urls.size) process.exit(0);

mkdirSync("public/media", { recursive: true });
const map = new Map();
for (const u of urls) {
  const name = new URL(u).pathname.split("/").pop();
  const local = `/media/${name}`;
  map.set(u, local);
  if (existsSync("public" + local)) continue; // same file used at another size: download once
  let buf;
  if (MOCK) buf = Buffer.from("mock");
  else {
    const res = await fetch(u);
    if (!res.ok) {
      console.error(`FAILED ${res.status} ${u}`);
      process.exit(1); // stop before changing any code
    }
    buf = Buffer.from(await res.arrayBuffer());
  }
  if (buf.length > 95 * 1024 * 1024) {
    console.error(`Too big for GitHub (${buf.length} bytes): ${u}`);
    process.exit(1);
  }
  writeFileSync("public" + local, buf);
  console.log(`saved ${local} (${(buf.length / 1024).toFixed(0)} KB)`);
}

let changed = 0;
for (const f of files) {
  const s = readFileSync(f, "utf8");
  const t = s.replace(URL_RE, (m) => map.get(m) ?? m);
  if (t !== s) {
    writeFileSync(f, t);
    changed++;
    console.log(`updated ${f}`);
  }
}
console.log(`Done: ${map.size} links now point to /media (${changed} source files updated)`);
