import type { RowDataPacket } from "mysql2/promise";
import { adminExecute, adminRows, columnsOf, forgetColumns } from "@/lib/admin/db";

function sqlMessage(error: unknown): string {
  if (typeof error === "object" && error !== null && "sqlMessage" in error) {
    return String((error as { sqlMessage?: unknown }).sqlMessage ?? "");
  }
  return error instanceof Error ? error.message : "";
}

async function ensureOnce(): Promise<void> {
  let columns = await columnsOf("blogs");
  if (columns.size === 0) return;
  if (!columns.has("published_at")) {
    forgetColumns("blogs");
    columns = await columnsOf("blogs");
  }
  if (!columns.has("published_at")) {
    try {
      await adminExecute("ALTER TABLE blogs ADD COLUMN published_at DATETIME NULL");
    } catch (error) {
      if (!/duplicate column/i.test(sqlMessage(error))) throw error;
    }
    forgetColumns("blogs");
    columns = await columnsOf("blogs");
  }
  if (!columns.has("published_at") || !columns.has("created_at")) return;
  const missing = await adminRows<RowDataPacket>(
    "SELECT id FROM blogs WHERE published_at IS NULL AND created_at IS NOT NULL LIMIT 1"
  );
  if (missing.length === 0) return;
  await adminExecute(
    "UPDATE blogs SET published_at = created_at WHERE published_at IS NULL AND created_at IS NOT NULL"
  );
}

let pending: Promise<void> | null = null;

/** Add `published_at` when it is missing and fill empty values from `created_at`. */
export function ensureBlogPublishedAtColumn(): Promise<void> {
  if (!pending) {
    pending = ensureOnce().catch((error) => {
      pending = null;
      throw error;
    });
  }
  return pending;
}
