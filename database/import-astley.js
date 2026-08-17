/**
 * Import database/astley.sql into local MySQL.
 * Tries common local credentials until one works.
 */
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

const SQL_FILE = path.join(__dirname, "astley.sql");

const CANDIDATES = [
  { host: "127.0.0.1", port: 3306, user: "root", password: "" },
  { host: "127.0.0.1", port: 3306, user: "root", password: "root" },
  { host: "127.0.0.1", port: 3306, user: "root", password: "password" },
  { host: "127.0.0.1", port: 3306, user: "root", password: "admin" },
  { host: "127.0.0.1", port: 3306, user: "root", password: "mysql" },
  { host: "localhost", port: 3306, user: "root", password: "" },
  { host: "127.0.0.1", port: 3306, user: "astley", password: "astley" },
];

async function tryConnect(cfg) {
  const conn = await mysql.createConnection({
    ...cfg,
    multipleStatements: true,
    charset: "utf8mb4",
  });
  await conn.ping();
  return conn;
}

async function main() {
  if (!fs.existsSync(SQL_FILE)) {
    throw new Error(`SQL file not found: ${SQL_FILE}`);
  }

  let conn = null;
  let used = null;

  for (const cfg of CANDIDATES) {
    try {
      process.stdout.write(`Trying ${cfg.user}@${cfg.host}:${cfg.port} ... `);
      conn = await tryConnect(cfg);
      used = cfg;
      console.log("OK");
      break;
    } catch (err) {
      console.log(`fail (${err.code || err.message})`);
    }
  }

  if (!conn) {
    throw new Error(
      "Could not connect to local MySQL. Update credentials in database/import-astley.js and retry.",
    );
  }

  const sql = fs.readFileSync(SQL_FILE, "utf8");
  console.log(`Importing ${SQL_FILE} ...`);
  await conn.query(sql);

  const [cats] = await conn.query("SELECT COUNT(*) AS c FROM astley.categories");
  const [prods] = await conn.query("SELECT COUNT(*) AS c FROM astley.products");
  const [tables] = await conn.query(
    "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = 'astley' ORDER BY TABLE_NAME",
  );

  console.log("\n✓ Database `astley` ready");
  console.log(`  Tables : ${tables.map((t) => t.TABLE_NAME).join(", ")}`);
  console.log(`  Categories seeded: ${cats[0].c}`);
  console.log(`  Products seeded  : ${prods[0].c}`);
  console.log(`  Connected as     : ${used.user}@${used.host}:${used.port}`);

  await conn.end();
}

main().catch((err) => {
  console.error("\nImport failed:", err.message);
  process.exit(1);
});
