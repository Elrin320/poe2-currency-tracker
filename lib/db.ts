import type Database from "better-sqlite3";
import path from "path";
import fs from "fs";
import os from "os";

// Vercel's (and most serverless) filesystems are read-only except /tmp, and
// /tmp is wiped between cold starts / deployments -- so this is a cache, not
// durable storage. Locally (npm run dev / npm start) we still use ./data so
// history survives restarts on a normal machine. See README section 4.
const DATA_DIR =
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join(os.tmpdir(), "poe2-currency-tracker")
    : path.join(process.cwd(), "data");

try {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
} catch {
  // Non-fatal: getDb() below will throw per-call instead of crashing the
  // whole module/import, and callers already handle that gracefully.
}

const DB_PATH = path.join(DATA_DIR, "app.db");

// Reuse a single connection across hot-reloads in dev.
declare global {
  var __poe2db: Database.Database | undefined;
}

export function getDb(): Database.Database {
  if (!global.__poe2db) {
    // Loaded lazily (and only here) so that a failure to load the native
    // binary -- which can happen on serverless platforms whose bundler
    // doesn't trace/ship it correctly -- throws a normal, catchable error
    // the first time someone actually needs the DB, instead of crashing this
    // whole module (and everything that imports it) at import time.
    let DatabaseCtor: typeof Database;
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      DatabaseCtor = require("better-sqlite3");
    } catch (err) {
      throw new Error(
        `better-sqlite3 native module unavailable in this runtime: ${
          err instanceof Error ? err.message : String(err)
        }`
      );
    }
    const db = new DatabaseCtor(DB_PATH);
    db.pragma("journal_mode = WAL");
    db.exec(`
      CREATE TABLE IF NOT EXISTS currency_snapshots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        league TEXT NOT NULL,
        currency_id TEXT NOT NULL,
        name TEXT NOT NULL,
        primary_value REAL,
        captured_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_snapshot_lookup
        ON currency_snapshots (league, currency_id, captured_at);

      CREATE TABLE IF NOT EXISTS sync_meta (
        league TEXT PRIMARY KEY,
        last_synced_at TEXT,
        source TEXT,
        status TEXT
      );
    `);
    global.__poe2db = db;
  }
  return global.__poe2db;
}

export interface SnapshotRow {
  currency_id: string;
  name: string;
  primary_value: number | null;
  captured_at: string;
}

export function recordSnapshots(
  league: string,
  rows: { id: string; name: string; primaryValue: number | null }[]
) {
  const db = getDb();
  const capturedAt = new Date().toISOString();
  const insert = db.prepare(
    `INSERT INTO currency_snapshots (league, currency_id, name, primary_value, captured_at)
     VALUES (@league, @currency_id, @name, @primary_value, @captured_at)`
  );
  const txn = db.transaction((items: typeof rows) => {
    for (const item of items) {
      insert.run({
        league,
        currency_id: item.id,
        name: item.name,
        primary_value: item.primaryValue,
        captured_at: capturedAt,
      });
    }
  });
  txn(rows);
  return capturedAt;
}

export function getHistory(league: string, currencyId: string, sinceDays: number) {
  const db = getDb();
  const since = new Date(Date.now() - sinceDays * 86400000).toISOString();
  const rows = db
    .prepare(
      `SELECT primary_value, captured_at FROM currency_snapshots
       WHERE league = ? AND currency_id = ? AND captured_at >= ?
       ORDER BY captured_at ASC`
    )
    .all(league, currencyId, since) as { primary_value: number | null; captured_at: string }[];
  return rows;
}

export function setSyncMeta(league: string, source: string, status: "ok" | "error" | "cached") {
  const db = getDb();
  db.prepare(
    `INSERT INTO sync_meta (league, last_synced_at, source, status)
     VALUES (@league, @ts, @source, @status)
     ON CONFLICT(league) DO UPDATE SET last_synced_at = @ts, source = @source, status = @status`
  ).run({ league, ts: new Date().toISOString(), source, status });
}

export function getSyncMeta(league: string) {
  const db = getDb();
  return db.prepare(`SELECT * FROM sync_meta WHERE league = ?`).get(league) as
    | { league: string; last_synced_at: string; source: string; status: string }
    | undefined;
}
