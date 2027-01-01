import { existsSync, readFileSync } from "node:fs";
import mysql from "mysql2/promise";
import type { RowDataPacket, ResultSetHeader } from "mysql2/promise";
import { duplicateStoredPhoto, renamedUploadPath, uploadFilePath } from "../lib/blog/photo.ts";

function loadEnv(file: string) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const separator = trimmed.indexOf("=");
    if (separator < 1) continue;
    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim().replace(/^["']|["']$/g, "");
    if (process.env[key] == null) process.env[key] = value;
  }
}

function storedUpload(value: string): { path: string; restore: (next: string) => string } | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const url = new URL(trimmed);
      if (!url.pathname.startsWith("/media/blog/") && !url.pathname.startsWith("/images/blog/uploads/")) return null;
      return {
        path: url.pathname,
        restore: (next) => `${url.origin}${next}`,
      };
    } catch {
      return null;
    }
  }
  if (!trimmed.startsWith("/media/blog/") && !trimmed.startsWith("/images/blog/uploads/")) return null;
  return { path: trimmed, restore: (next) => next };
}

loadEnv(".env.local");
loadEnv(".env");

const PHOTO_COLUMNS = ["featured_image", "image", "image_src", "thumbnail"] as const;
const TABLES = ["blogs", "recent_cases"] as const;

const host = process.env.MYSQL_HOST || process.env.DB_HOST || "127.0.0.1";
const port = Number(process.env.MYSQL_PORT || process.env.DB_PORT || 3306);
const user = process.env.MYSQL_USER || process.env.DB_USER;
const password = process.env.MYSQL_PASSWORD || process.env.DB_PASSWORD || "";
const database = process.env.MYSQL_DATABASE || process.env.DB_NAME || "bansal_lawyers";

if (!user && !process.env.DATABASE_URL) {
  console.error("MySQL is not configured. Set MYSQL_USER and MYSQL_DATABASE in .env.local.");
  process.exit(1);
}

const pool = process.env.DATABASE_URL
  ? mysql.createPool({ uri: process.env.DATABASE_URL })
  : mysql.createPool({
      host,
      port,
      user,
      password,
      database,
      ssl: process.env.MYSQL_SSL === "true" ? { rejectUnauthorized: false } : undefined,
    });

const apply = process.argv.includes("--apply");

type PhotoRow = RowDataPacket & {
  id: number;
  slug: string;
};

async function columnsOf(table: string) {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?`,
    [table]
  );
  return new Set(rows.map((row) => String(row.COLUMN_NAME)));
}

let planned = 0;
let updated = 0;
let missing = 0;

try {
  for (const table of TABLES) {
    const columns = await columnsOf(table);
    if (!columns.has("id") || !columns.has("slug")) {
      console.log(`${table}: skipped, id or slug is missing`);
      continue;
    }
    const photoColumns = PHOTO_COLUMNS.filter((column) => columns.has(column));
    if (photoColumns.length === 0) {
      console.log(`${table}: no photo columns`);
      continue;
    }
    const [rows] = await pool.query<PhotoRow[]>(
      `SELECT id, slug, ${photoColumns.map((column) => `\`${column}\``).join(", ")} FROM \`${table}\``
    );
    console.log(`${table}: ${rows.length} rows, columns ${photoColumns.join(", ")}`);
    for (const row of rows) {
      const slug = String(row.slug ?? "").trim();
      if (!slug) continue;
      for (const column of photoColumns) {
        const current = String(row[column] ?? "").trim();
        const stored = storedUpload(current);
        if (!stored) continue;
        const nextPath = renamedUploadPath(stored.path, slug);
        if (!nextPath || nextPath === stored.path) continue;
        const next = stored.restore(nextPath);
        const fileState = uploadFilePath(stored.path) ? "file found" : "file missing";
        planned += 1;
        if (!apply) {
          console.log(`plan ${table} #${row.id} ${column}: ${current} -> ${next} (${fileState})`);
          continue;
        }
        const result = await duplicateStoredPhoto(stored.path, nextPath);
        if (result === "missing") {
          missing += 1;
          console.log(`missing ${table} #${row.id} ${current}`);
          continue;
        }
        await pool.query<ResultSetHeader>(
          `UPDATE \`${table}\` SET \`${column}\` = ? WHERE id = ? AND \`${column}\` = ?`,
          [next, row.id, current]
        );
        updated += 1;
        console.log(`${result} ${table} #${row.id} ${column}: ${current} -> ${next}`);
      }
    }
  }
  if (!apply) {
    console.log(`Dry run: ${planned} photo paths would be renamed. Run again with --apply to copy files and update the database.`);
  } else {
    console.log(`Applied: ${updated} paths updated, ${missing} skipped because the original file was missing.`);
  }
} finally {
  await pool.end();
}
