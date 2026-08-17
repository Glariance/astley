import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const APP_DIR = path.join(ROOT, "src", "app");
const VIEWS_DIR = path.join(ROOT, "src", "views");

function walkViews(dir, base = "") {
  const map = new Map();
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      Object.assign(map, Object.fromEntries(walkViews(full, rel)));
    } else if (entry.name.endsWith(".tsx")) {
      const name = entry.name.replace(".tsx", "");
      map.set(name, `@/views/${rel.replace(/\\/g, "/").replace(".tsx", "")}`);
    }
  }
  return map;
}

const viewMap = walkViews(VIEWS_DIR);

function fixPage(file) {
  let content = fs.readFileSync(file, "utf8");
  const importMatch = content.match(/import (\w+) from "(@\/views\/[^"]+)";/);
  if (!importMatch) return;
  const [, compName, oldPath] = importMatch;
  const correctPath = viewMap.get(compName);
  if (correctPath && oldPath !== correctPath) {
    content = content.replace(oldPath, correctPath);
    fs.writeFileSync(file, content);
    console.log(`Fixed ${path.relative(APP_DIR, file)}: ${oldPath} → ${correctPath}`);
  }
}

function walkApp(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkApp(full);
    else if (entry.name === "page.tsx") fixPage(full);
  }
}

walkApp(APP_DIR);
