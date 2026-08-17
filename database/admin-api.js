/**
 * Local MySQL admin auth API for Astley.
 * Run: node database/admin-api.js
 * Default: http://127.0.0.1:8787
 */
const http = require("http");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const mysql = require("mysql2/promise");

const PORT = Number(process.env.ADMIN_API_PORT || 8787);
const HOST = process.env.ADMIN_API_HOST || "127.0.0.1";
const SECRET = process.env.ADMIN_SESSION_SECRET || "astley-local-admin-secret-change-me";
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || "127.0.0.1",
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DATABASE || "astley",
  waitForConnections: true,
  connectionLimit: 5,
});

function json(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Content-Length": Buffer.byteLength(payload),
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function signToken(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", SECRET).update(body).digest("base64url");
  return `${body}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  const expected = crypto.createHmac("sha256", SECRET).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!data.exp || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

function getBearer(req) {
  const h = req.headers.authorization || "";
  if (h.startsWith("Bearer ")) return h.slice(7).trim();
  return null;
}

async function loadUserRoles(userId) {
  const [rows] = await pool.query(
    "SELECT role FROM user_roles WHERE user_id = ?",
    [userId],
  );
  return rows.map((r) => r.role);
}

async function handleLogin(body) {
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (!email || !password) {
    return { status: 400, body: { error: "Enter email and password" } };
  }

  const [users] = await pool.query(
    "SELECT id, email, full_name, password_hash, is_active FROM users WHERE email = ? LIMIT 1",
    [email],
  );
  const user = users[0];
  if (!user || !user.is_active) {
    return { status: 401, body: { error: "Invalid login credentials" } };
  }
  if (!user.password_hash) {
    return { status: 401, body: { error: "Invalid login credentials" } };
  }

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    return { status: 401, body: { error: "Invalid login credentials" } };
  }

  const roles = await loadUserRoles(user.id);
  if (!roles.length) {
    return {
      status: 403,
      body: { error: "This account has no admin access. Ask a Super Admin to grant a role." },
    };
  }

  const token = signToken({
    sub: user.id,
    email: user.email,
    name: user.full_name,
    roles,
    exp: Date.now() + TOKEN_TTL_MS,
  });

  return {
    status: 200,
    body: {
      token,
      user: {
        id: String(user.id),
        email: user.email,
        full_name: user.full_name,
      },
      roles,
    },
  };
}

async function handleSignup(body) {
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const fullName = String(body.full_name || "Astley Admin").trim();

  if (!email || !password) {
    return { status: 400, body: { error: "Enter email and password" } };
  }
  if (password.length < 8) {
    return { status: 400, body: { error: "Password must be at least 8 characters" } };
  }

  const [[{ count }]] = await pool.query(
    "SELECT COUNT(*) AS count FROM user_roles WHERE role = 'super_admin'",
  );
  if (Number(count) > 0) {
    return {
      status: 403,
      body: { error: "An admin already exists. Ask a Super Admin to invite you." },
    };
  }

  const [existing] = await pool.query("SELECT id FROM users WHERE email = ? LIMIT 1", [email]);
  if (existing[0]) {
    return { status: 409, body: { error: "Email already registered" } };
  }

  const hash = await bcrypt.hash(password, 10);
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [ins] = await conn.query(
      "INSERT INTO users (email, password_hash, full_name, email_confirmed, is_active) VALUES (?, ?, ?, 1, 1)",
      [email, hash, fullName],
    );
    const userId = ins.insertId;
    await conn.query(
      "INSERT INTO profiles (id, email, full_name) VALUES (?, ?, ?)",
      [userId, email, fullName],
    );
    await conn.query(
      "INSERT INTO user_roles (user_id, role) VALUES (?, 'super_admin')",
      [userId],
    );
    await conn.commit();

    const roles = ["super_admin"];
    const token = signToken({
      sub: userId,
      email,
      name: fullName,
      roles,
      exp: Date.now() + TOKEN_TTL_MS,
    });

    return {
      status: 200,
      body: {
        token,
        user: { id: String(userId), email, full_name: fullName },
        roles,
      },
    };
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

async function handleMe(req) {
  const token = getBearer(req);
  const data = verifyToken(token);
  if (!data) return { status: 401, body: { error: "Not authenticated" } };

  const [users] = await pool.query(
    "SELECT id, email, full_name, is_active FROM users WHERE id = ? LIMIT 1",
    [data.sub],
  );
  const user = users[0];
  if (!user || !user.is_active) {
    return { status: 401, body: { error: "Not authenticated" } };
  }
  const roles = await loadUserRoles(user.id);
  if (!roles.length) {
    return { status: 403, body: { error: "No admin access" } };
  }

  return {
    status: 200,
    body: {
      user: {
        id: String(user.id),
        email: user.email,
        full_name: user.full_name,
      },
      roles,
    },
  };
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    });
    return res.end();
  }

  const url = new URL(req.url || "/", `http://${HOST}:${PORT}`);

  try {
    if (req.method === "GET" && url.pathname === "/health") {
      await pool.query("SELECT 1");
      return json(res, 200, { ok: true, database: "astley" });
    }

    if (req.method === "POST" && url.pathname === "/api/admin/login") {
      const body = await readBody(req);
      const result = await handleLogin(body);
      return json(res, result.status, result.body);
    }

    if (req.method === "POST" && url.pathname === "/api/admin/signup") {
      const body = await readBody(req);
      const result = await handleSignup(body);
      return json(res, result.status, result.body);
    }

    if (req.method === "GET" && url.pathname === "/api/admin/me") {
      const result = await handleMe(req);
      return json(res, result.status, result.body);
    }

    if (req.method === "POST" && url.pathname === "/api/admin/logout") {
      return json(res, 200, { ok: true });
    }

    return json(res, 404, { error: "Not found" });
  } catch (err) {
    console.error("[admin-api]", err);
    return json(res, 500, { error: err.message || "Server error" });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Astley admin API listening on http://${HOST}:${PORT}`);
  console.log(`MySQL: ${process.env.MYSQL_USER || "root"}@${process.env.MYSQL_HOST || "127.0.0.1"}/${process.env.MYSQL_DATABASE || "astley"}`);
});
