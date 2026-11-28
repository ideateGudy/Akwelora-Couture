import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const srcDir = path.join(root, "src");

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else results.push(full);
  }
  return results;
}

const files = walk(srcDir).filter((f) => /\.(ts|tsx)$/.test(f));
const findings = [];

for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (line.includes("TODO(client)")) {
      findings.push({
        file: path.relative(root, file),
        line: idx + 1,
        text: line.trim(),
      });
    }
  });
}

if (findings.length === 0) {
  console.log("0 TODO(client) placeholders remaining.");
} else {
  console.log(`Found ${findings.length} TODO(client) placeholder(s) in src/:`);
  for (const item of findings) {
    console.log(`  - ${item.file}:${item.line}  ${item.text}`);
  }
}
