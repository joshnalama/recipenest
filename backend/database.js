/**
 * database.js
 * Uses 'sql.js' (pure-JS SQLite, no native build tools needed).
 * The database is persisted to disk as recipenest.db.
 */

const path = require('path');
const fs   = require('fs');

const DB_PATH = path.join(__dirname, 'recipenest.db');

let db = null;
let SQL = null;

/**
 * Initialise sql.js and load (or create) the database file.
 * Returns a promise that resolves to the db instance.
 */
async function initDb() {
  if (db) return db;

  // Lazy-load sql.js (async initialisation)
  const initSqlJs = require('sql.js');
  SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  // Enable WAL-like behaviour (sql.js is in-memory so we just persist on write)
  db.run('PRAGMA foreign_keys = ON;');

  createTables();
  persist(); // write initial file
  return db;
}

/** Create tables if they don't exist */
function createTables() {
  db.run(`
    CREATE TABLE IF NOT EXISTS chefs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      bio TEXT,
      specialty TEXT,
      location TEXT,
      phone TEXT,
      profile_image TEXT,
      is_approved INTEGER DEFAULT 0,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chef_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      ingredients TEXT,
      instructions TEXT,
      category TEXT,
      cooking_time TEXT,
      difficulty TEXT,
      image_url TEXT,
      is_reported INTEGER DEFAULT 0,
      report_reason TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (chef_id) REFERENCES chefs(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS admin (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

/** Persist the in-memory database to disk */
function persist() {
  if (!db) return;
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

/**
 * Thin wrapper that mimics the better-sqlite3 API used in routes:
 *   db.prepare(sql).get(...params)
 *   db.prepare(sql).all(...params)
 *   db.prepare(sql).run(...params)
 *   db.exec(sql)
 */
function getDb() {
  if (!db) throw new Error('Database not initialised. Call initDb() first.');

  return {
    prepare(sql) {
      return {
        get(...params) {
          const stmt = db.prepare(sql);
          stmt.bind(params);
          if (stmt.step()) {
            const row = stmt.getAsObject();
            stmt.free();
            return row;
          }
          stmt.free();
          return undefined;
        },
        all(...params) {
          const results = [];
          const stmt = db.prepare(sql);
          stmt.bind(params);
          while (stmt.step()) results.push(stmt.getAsObject());
          stmt.free();
          return results;
        },
        run(...params) {
          db.run(sql, params);
          persist();
          // sql.js: last_insert_rowid() via exec returns [{columns,values}]
          const rows = db.exec('SELECT last_insert_rowid()');
          const lastInsertRowid = (rows.length && rows[0].values.length)
            ? rows[0].values[0][0]
            : null;
          return { lastInsertRowid };
        },
      };
    },
    exec(sql) {
      db.run(sql);
      persist();
    },
  };
}

module.exports = { initDb, getDb, persist };
