/**
 * GitHub Pages (`output: "export"`) needs `export const dynamic = "force-static"`
 * on icon/manifest routes. Local builds use `cacheComponents`, which forbids that
 * segment config. Patch only when GITHUB_PAGES=true, then restore after build.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const targets = [
  "src/app/icon.tsx",
  "src/app/apple-icon.tsx",
  "src/app/manifest.ts",
  "src/app/icons/icon-192/route.tsx",
  "src/app/icons/icon-512/route.tsx",
];

const MARK = 'export const dynamic = "force-static";';
const isPages = process.env.GITHUB_PAGES === "true";
/** @type {{ file: string, before: string }[]} */
const backups = [];

function insertForceStatic(source) {
  if (source.includes(MARK)) return source;
  const importBlock = /^((?:import[\s\S]*?;\r?\n)+)/;
  if (importBlock.test(source)) {
    return source.replace(importBlock, `$1\n${MARK}\n`);
  }
  return `${MARK}\n${source}`;
}

function patch() {
  for (const rel of targets) {
    const file = path.join(root, rel);
    const before = fs.readFileSync(file, "utf8");
    const after = insertForceStatic(before);
    if (after === before) continue;
    backups.push({ file, before });
    fs.writeFileSync(file, after);
  }
}

function restore() {
  for (const { file, before } of backups) {
    fs.writeFileSync(file, before);
  }
}

if (isPages) patch();

const result = spawnSync("npx", ["next", "build"], {
  cwd: root,
  stdio: "inherit",
  shell: true,
  env: process.env,
});

if (isPages) restore();

process.exit(result.status ?? 1);
