import fs from "node:fs";
import path from "node:path";

const VIEWS = path.resolve(import.meta.dirname, "../src/views");

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (e.name.endsWith(".tsx")) fix(f);
  }
}

function fix(file) {
  let c = fs.readFileSync(file, "utf8");
  const orig = c;

  c = c.replace(/href="\/category\/\$slug"\s*/g, "href={`/category/${c.slug}`} ");
  c = c.replace(/href="\/blog\/\$slug"\s*/g, "href={`/blog/${p.slug}`} ");
  c = c.replace(/href="\/product\/\$slug"\s*/g, "href={`/product/${i.slug}`} ");

  // Fix wrong variable in category loops - use c.slug from key={c.slug}
  if (c.includes("key={c.slug}") && c.includes("/category/${c.slug}")) {
    // ok
  }

  if (c !== orig) {
    fs.writeFileSync(file, c);
    console.log("Fixed", path.relative(VIEWS, file));
  }
}

walk(VIEWS);
