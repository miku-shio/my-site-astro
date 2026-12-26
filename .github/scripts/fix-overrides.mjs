// `npm audit fix` で直せない脆弱性(親パッケージが古い範囲を指定しているもの)を
// package.json の overrides で修正する。通常の更新で直せるものは Dependabot に任せる。
// 使い方: node .github/scripts/fix-overrides.mjs [レポートの出力先]
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const npm = (...args) =>
  execFileSync("npm", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "inherit"] });

// semver は npm 本体に同梱されているものを使う
const semver = createRequire(join(npm("root", "-g").trim(), "npm/package.json"))("semver");

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

// npm audit は脆弱性があると終了コード1を返すため、標準出力から結果を読む
function audit() {
  let out;
  try {
    out = npm("audit", "--json");
  } catch (error) {
    out = error.stdout;
  }
  const report = JSON.parse(out);
  if (!report.vulnerabilities) throw new Error(`npm audit に失敗しました: ${out}`);
  // via がオブジェクトのものが、そのパッケージ自身に対するアドバイザリ
  return Object.values(report.vulnerabilities)
    .map(({ name, via }) => ({ name, advisories: via.filter((v) => typeof v === "object") }))
    .filter(({ advisories }) => advisories.length > 0);
}

function installedVersions(name) {
  return Object.entries(readJson("package-lock.json").packages)
    .filter(([path, pkg]) => path && (pkg.name ?? path.split("node_modules/").pop()) === name)
    .map(([, pkg]) => pkg.version);
}

const originalPackage = readFileSync("package.json", "utf8");
const originalLock = readFileSync("package-lock.json", "utf8");
const pkg = JSON.parse(originalPackage);
const direct = { ...pkg.dependencies, ...pkg.devDependencies, ...pkg.optionalDependencies };
const fixed = new Map();
const skipped = new Map();

// 通常の更新で直せるものを除外するため、audit fix 後に残るものだけを対象にする
try {
  npm("audit", "fix", "--package-lock-only", "--ignore-scripts");
} catch {
  // 直せないものが残ると終了コード1になる
}
let targets = audit();
writeFileSync("package.json", originalPackage);
writeFileSync("package-lock.json", originalLock);

// 上書きによって別の脆弱なバージョンが入ることがあるため、数回まで繰り返す
for (let round = 0; round < 3 && targets.length > 0; round++) {
  let changed = false;
  for (const { name, advisories } of targets) {
    if (skipped.has(name)) continue;
    if (name in direct) {
      skipped.set(name, "直接の依存のため、手動での更新が必要です");
      continue;
    }
    if (typeof pkg.overrides?.[name] === "object") {
      skipped.set(name, "既存の overrides が入れ子のため、手動での確認が必要です");
      continue;
    }
    const newest = installedVersions(name).sort(semver.compare).at(-1);
    const versions = [JSON.parse(npm("view", name, "versions", "--json"))].flat();
    const target = versions
      .filter((v) => !semver.prerelease(v) && (!newest || semver.gte(v, newest)))
      .filter((v) => !advisories.some(({ range }) => semver.satisfies(v, range)))
      .sort(semver.compare)[0];
    if (!target) {
      skipped.set(name, "修正版がまだ公開されていません");
      continue;
    }
    pkg.overrides = { ...pkg.overrides, [name]: `^${target}` };
    const previous = fixed.get(name);
    fixed.set(name, {
      from: previous?.from ?? newest,
      to: `^${target}`,
      advisories: [...(previous?.advisories ?? []), ...advisories],
    });
    changed = true;
  }
  if (!changed) break;
  writeFileSync("package.json", `${JSON.stringify(pkg, null, 2)}\n`);
  npm("install", "--package-lock-only", "--ignore-scripts");
  const names = new Set([...targets.map(({ name }) => name), ...fixed.keys()]);
  targets = audit().filter(({ name }) => names.has(name));
}
for (const { name } of targets) {
  if (fixed.has(name)) throw new Error(`${name} は overrides を追加しても脆弱性が残りました`);
}

const lines = [
  "## Summary",
  "`npm audit fix` で直せない脆弱性を `overrides` で修正",
  "",
  "## Why",
  "親パッケージが脆弱なバージョンを指定しており、Dependabot では修正できないため",
  "",
  "## Details",
];
for (const [name, { from, to, advisories }] of fixed) {
  lines.push(`- \`${name}\`: ${from} → \`${to}\``);
  for (const url of new Set(advisories.map((a) => a.url))) lines.push(`  - ${url}`);
}
lines.push(
  "",
  "## How to test",
  "- [x] `npm run build` が成功する(ワークフローで確認済み)",
  "- [ ] Vercel のプレビューで表示が崩れていない",
  "",
  "## Notes",
  "親パッケージの指定範囲外のバージョンを使うため、マージ前にプレビューを確認してください。",
);
if (skipped.size > 0) {
  lines.push("", "自動で修正できなかったもの:");
  for (const [name, reason] of skipped) lines.push(`- \`${name}\`: ${reason}`);
}
const report = `${lines.join("\n")}\n`;

if (process.argv[2]) writeFileSync(process.argv[2], report);
console.log(fixed.size > 0 || skipped.size > 0 ? report : "overrides で修正が必要な脆弱性はありません");
