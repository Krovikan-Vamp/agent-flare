#!/usr/bin/env node
// Bumps the patch number in package.json and package-lock.json, keeping a pre-release tag (0.1.13-beta -> 0.1.14-beta).
// `npm run deploy` runs this first; commit the bump with the release. CI can't commit, so there the version is
// the one in the release commit: bump it in the pull request (`npm run bump`).
import { readFileSync, writeFileSync } from "node:fs";

if (process.env.CI && !process.argv.includes("--force")) {
  console.log("CI: keeping the committed version");
  process.exit(0);
}
const file = new URL("../package.json", import.meta.url);
const text = readFileSync(file, "utf8");
const { version } = JSON.parse(text);
const m = /^(\d+)\.(\d+)\.(\d+)(-[0-9A-Za-z.-]+)?$/.exec(version ?? "");
if (!m) throw new Error(`package.json version "${version}" is not x.y.z or x.y.z-tag`);
const next = `${m[1]}.${m[2]}.${Number(m[3]) + 1}${m[4] ?? ""}`;
writeFileSync(file, text.replace(`"version": "${version}"`, `"version": "${next}"`));
const lockFile = new URL("../package-lock.json", import.meta.url);
const lock = JSON.parse(readFileSync(lockFile, "utf8"));
lock.version = next;
lock.packages[""].version = next;
writeFileSync(lockFile, `${JSON.stringify(lock, null, 2)}\n`);
console.log(`version ${version} -> ${next}`);
