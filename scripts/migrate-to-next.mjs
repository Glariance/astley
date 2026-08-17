/**
 * One-time migration: TanStack route files → Next.js app/ pages + src/views/
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const ROUTES_DIR = path.join(ROOT, "src", "routes");
const VIEWS_DIR = path.join(ROOT, "src", "views");
const APP_DIR = path.join(ROOT, "src", "app");

const SKIP = new Set([
  "__root.tsx",
  "README.md",
  "admin.products.tsx",
  "admin.orders.tsx",
  "admin.cms.tsx",
  "sitemap[.]xml.ts",
  "admin.tsx",
]);

const DYNAMIC_LOADERS = {
  "product.$slug.tsx": {
    appPath: "product/[slug]",
    imports: `import { PRODUCTS, productBySlug, productsByCategory, categoryBySlug } from "@/lib/catalog";`,
    staticParams: `export function generateStaticParams() {\n  return PRODUCTS.map((p) => ({ slug: p.slug }));\n}`,
    dataFn: (slug) => `
  const product = productBySlug(slug);
  if (!product) notFound();
  const category = categoryBySlug(product.category);
  const related = productsByCategory(product.category).filter((x) => x.slug !== slug).slice(0, 4);`,
    props: "product={product} category={category} related={related}",
    viewName: "ProductPage",
  },
  "category.$slug.tsx": {
    appPath: "category/[slug]",
    imports: `import { CATEGORIES, categoryBySlug, productsByCategory } from "@/lib/catalog";`,
    staticParams: `export function generateStaticParams() {\n  return CATEGORIES.map((c) => ({ slug: c.slug }));\n}`,
    dataFn: (slug) => `
  const category = categoryBySlug(slug);
  if (!category) notFound();
  const products = productsByCategory(slug);`,
    props: "category={category} products={products}",
    viewName: "CategoryPage",
  },
  "blog.$slug.tsx": {
    appPath: "blog/[slug]",
    imports: `import { POSTS, postBySlug } from "@/lib/posts";`,
    staticParams: `export function generateStaticParams() {\n  return POSTS.map((p) => ({ slug: p.slug }));\n}`,
    dataFn: (slug) => `
  const post = postBySlug(slug);
  if (!post) notFound();`,
    props: "post={post}",
    viewName: "BlogPostPage",
  },
  "admin.products.$id.tsx": {
    appPath: "admin/products/[id]",
    clientOnly: true,
    props: "id={id}",
    viewName: "AdminProductEditPage",
    paramName: "id",
  },
  "admin.orders.$id.tsx": {
    appPath: "admin/orders/[id]",
    clientOnly: true,
    props: "id={id}",
    viewName: "AdminOrderDetailPage",
    paramName: "id",
  },
  "admin.cms.$slug.tsx": {
    appPath: "admin/cms/[slug]",
    clientOnly: true,
    props: "slug={slug}",
    viewName: "AdminCmsEditPage",
    paramName: "slug",
  },
};

function routeFileToAppPath(filename) {
  if (filename === "index.tsx") return "";
  if (filename === "admin.index.tsx") return "admin";
  if (filename.endsWith(".index.tsx")) {
    const base = filename.replace(".index.tsx", "").replace(/\./g, "/");
    return base;
  }
  const base = filename.replace(".tsx", "");
  if (base.includes(".$")) {
    const dyn = DYNAMIC_LOADERS[filename];
    if (dyn) return dyn.appPath;
  }
  return base.replace(/\./g, "/");
}

function stripRouteWrapper(content) {
  let out = content;
  out = out.replace(/^import type \{\} from "@tanstack\/react-start";\n?/m, "");
  out = out.replace(/^import \{ createFileRoute[^}]*\} from "@tanstack\/react-router";\n?/m, "");
  out = out.replace(/^import \{ createFileRoute,[^}]*\} from "@tanstack\/react-router";\n?/m, "");
  out = out.replace(/export const Route = createFileRoute\([^)]*\)\(\{[\s\S]*?\}\);\n?/m, "");
  out = out.replace(/Route\.useLoaderData\(\)/g, "loaderData");
  out = out.replace(/Route\.useParams\(\)/g, "params");
  out = out.replace(/const \{ ([^}]+) \} = loaderData;/g, "// loaderData injected via props");
  return out;
}

function fixImports(content) {
  let out = content;
  out = out.replace(
    /import \{([^}]*)\} from "@tanstack\/react-router";/g,
    (match, imports) => {
      const parts = imports.split(",").map((s) => s.trim()).filter(Boolean);
      const next = [];
      const rest = [];
      for (const p of parts) {
        if (p === "Link") next.push("Link");
        else if (p === "useNavigate") rest.push("useRouter");
        else if (p === "useRouterState") rest.push("usePathname");
        else if (p === "useParams") rest.push("useParams");
        else if (p === "notFound") rest.push("notFound");
        else if (p === "Outlet") rest.push("/* Outlet removed */");
        else if (p === "createFileRoute") continue;
        else rest.push(p);
      }
      let result = "";
      if (next.length) result += `import Link from "next/link";\n`;
      if (rest.length) result += `import { ${rest.join(", ")} } from "next/navigation";\n`;
      return result || "";
    },
  );
  out = out.replace(/import \{ Link \} from "@tanstack\/react-router";/g, `import Link from "next/link";`);
  out = out.replace(/import \{ Link, useNavigate \} from "@tanstack\/react-router";/g,
    `import Link from "next/link";\nimport { useRouter } from "next/navigation";`);
  out = out.replace(/import \{ Link, useRouterState \} from "@tanstack\/react-router";/g,
    `import Link from "next/link";\nimport { usePathname } from "next/navigation";`);
  out = out.replace(/<Link([^>]*)\s+to=/g, "<Link$1 href=");
  out = out.replace(/params=\{\{([^}]+)\}\}/g, (_, inner) => {
    const pairs = inner.split(",").map((s) => s.trim());
    const expr = pairs.map((p) => {
      const [k, v] = p.split(":").map((x) => x.trim());
      return `\${${v}}`;
    });
    return "";
  });
  out = out.replace(/navigate\(\{ to: "([^"]+)" \}\)/g, 'router.push("$1")');
  out = out.replace(/navigate\(\{ to: "([^"]+)", search: ([^}]+) \}\)/g, 'router.push(`$1?${search}`)');
  out = out.replace(/const navigate = useNavigate\(\);/g, "const router = useRouter();");
  out = out.replace(/useRouterState\(\{ select: \(s\) => s\.location\.pathname \}\)/g, "usePathname()");
  out = out.replace(/useRouterState\(\{ select: s => s\.location\.pathname \}\)/g, "usePathname()");
  out = out.replace(/throw notFound\(\)/g, "notFound()");
  return out;
}

function extractComponentName(content, filename) {
  const dyn = DYNAMIC_LOADERS[filename];
  if (dyn?.viewName) return dyn.viewName;
  const fnMatch = content.match(/function (\w+)\s*\(/);
  if (fnMatch) return fnMatch[1];
  const inline = content.match(/component:\s*(\w+)/);
  if (inline) return inline[1];
  const base = filename.replace(".tsx", "").replace(/\./g, "-");
  return base.split("-").map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1))).join("") + "Page";
}

function transformView(content, filename, componentName) {
  let out = stripRouteWrapper(content);
  out = fixImports(out);

  const dyn = DYNAMIC_LOADERS[filename];
  if (dyn && !dyn.clientOnly) {
    out = out.replace(
      new RegExp(`function ${componentName}\\(\\)`),
      `export default function ${componentName}({ ${dyn.props.split("=")[0].trim()}, ...rest }: any)`,
    );
  } else if (dyn?.clientOnly) {
    out = `"use client";\n\n` + out;
    out = out.replace(
      /const \{ (id|slug) \} = params;/,
      `export default function ${componentName}({ ${dyn.paramName} }: { ${dyn.paramName}: string }) {`,
    );
    out = out.replace(new RegExp(`function ${componentName}\\(\\)[^{]*\\{`), "");
  } else {
    if (!out.includes('"use client"') && !out.includes("export default")) {
      out = out.replace(
        new RegExp(`function ${componentName}\\(`),
        `export default function ${componentName}(`,
      );
    }
  }

  if (!out.includes("export default") && componentName) {
    out += `\nexport default ${componentName};\n`;
  }

  return out;
}

function createPageWrapper(filename, componentName, viewImportPath) {
  const dyn = DYNAMIC_LOADERS[filename];
  const appPath = routeFileToAppPath(filename);

  if (dyn && !dyn.clientOnly) {
    return `${dyn.imports}
import { notFound } from "next/navigation";
import ${componentName} from "${viewImportPath}";

${dyn.staticParams}

type Props = { params: Promise<{ slug: string }> };

export default async function Page({ params }: Props) {
  const { slug } = await params;${dyn.dataFn("slug")}
  return <${componentName} ${dyn.props} />;
}
`;
  }

  if (dyn?.clientOnly) {
    return `"use client";

import ${componentName} from "${viewImportPath}";
import { useParams } from "next/navigation";

export default function Page() {
  const params = useParams();
  const ${dyn.paramName} = params.${dyn.paramName} as string;
  return <${componentName} ${dyn.paramName}={${dyn.paramName}} />;
}
`;
  }

  return `import ${componentName} from "${viewImportPath}";

export default function Page() {
  return <${componentName} />;
}
`;
}

function main() {
  fs.mkdirSync(VIEWS_DIR, { recursive: true });
  const files = fs.readdirSync(ROUTES_DIR).filter((f) => f.endsWith(".tsx") && !SKIP.has(f));

  for (const file of files) {
    const content = fs.readFileSync(path.join(ROUTES_DIR, file), "utf8");
    const componentName = extractComponentName(content, file);
    const viewContent = transformView(content, file, componentName);

    const appPath = routeFileToAppPath(file);
    const viewRel = appPath ? appPath.replace(/\[(\w+)\]/g, "$1") : "home";
    const viewDir = path.join(VIEWS_DIR, path.dirname(viewRel === "home" ? "index" : viewRel));
    fs.mkdirSync(viewDir, { recursive: true });

    const viewFile = path.join(viewDir, `${componentName}.tsx`);
    fs.writeFileSync(viewFile, viewContent);

    const viewImport = `@/views/${viewRel === "home" ? "index" : viewRel}/${componentName}`.replace(/\\/g, "/");
    const pageDir = path.join(APP_DIR, appPath);
    fs.mkdirSync(pageDir, { recursive: true });
    fs.writeFileSync(
      path.join(pageDir, "page.tsx"),
      createPageWrapper(file, componentName, viewImport),
    );
    console.log(`✓ ${file} → app/${appPath}/page.tsx`);
  }
}

main();
