import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "src");
const targets = [path.join(root, "content"), path.join(root, "lib"), path.join(root, "app")];
const banned = [
  /\btodo\b/i,
  /\btbd\b/i,
  /lorem ipsum/i,
  /coming soon/i,
  /\[confirm/i,
  /\bverify\b/i,
  /not confirmed/i,
  /placeholder text/i,
  /\bxxx\b/i,
  /\bYour Name\b/,
  /example\.com/i,
];

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.(mdx|ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

const problems: string[] = [];
for (const file of targets.flatMap(walk)) {
  const lines = fs.readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const pattern of banned) {
      if (pattern.test(line)) {
        problems.push(`${path.relative(process.cwd(), file)}:${i + 1}  ${pattern}  ${line.trim().slice(0, 100)}`);
      }
    }
  });
}

if (problems.length) {
  console.error("Public copy check failed. Rewrite these lines:\n" + problems.join("\n"));
  process.exit(1);
}
console.log("Public copy check passed.");
