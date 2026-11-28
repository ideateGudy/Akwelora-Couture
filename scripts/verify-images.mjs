import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const srcDir = path.join(root, "src");
const publicDir = path.join(root, "public");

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
const errors = [];

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  if (content.includes("devImage(") || content.includes("dev-image")) {
    errors.push(`Found devImage reference in ${path.relative(root, file)}`);
  }

  const matches = content.matchAll(/["'](\/images\/[^"'`$]+\.(?:webp|jpg|jpeg|png))["']/g);
  for (const m of matches) {
    const rel = m[1].replace(/^\//, "");
    const target = path.join(publicDir, rel);
    if (!fs.existsSync(target)) {
      errors.push(`Missing image referenced in ${path.relative(root, file)}: ${m[1]}`);
    }
  }
}

// Also verify every file in docs/IMAGE-MANIFEST.json exists on disk
const manifest = JSON.parse(
  fs.readFileSync(path.join(root, "docs/IMAGE-MANIFEST.json"), "utf8"),
);
for (const [slug, cats] of Object.entries(manifest.designs)) {
  for (const [cat, paths] of Object.entries(cats)) {
    for (const p of paths) {
      if (!fs.existsSync(path.join(root, p))) {
        errors.push(`Missing manifest image for ${slug}/${cat}: ${p}`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error("IMAGE VERIFICATION FAILED:\n" + errors.join("\n"));
  process.exit(1);
}

console.log("All real photography verified: 0 devImage references, all manifest & referenced images exist.");
