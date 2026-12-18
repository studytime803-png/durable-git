
import { DurableObject } from "cloudflare:workers";
import type { Env } from "./env";

export type RepoInfo = {
  name: string;
  desc: string;
  owner: string;
  section: string;
  priv: number;
  idle: number;
  ver: number;
};

export type RepoConfig = {
  desc?: string;
  owner?: string;
  section?: string;
  priv?: boolean;
};

export class Registry extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);

    ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS repos (
        name TEXT PRIMARY KEY,
        desc TEXT NOT NULL DEFAULT '',
        owner TEXT NOT NULL DEFAULT '',
        section TEXT NOT NULL DEFAULT '',
        priv INTEGER NOT NULL DEFAULT 0,
        idle INTEGER NOT NULL DEFAULT 0,
        ver INTEGER NOT NULL DEFAULT 1
      );
    `);

    for (const col of [
      "section TEXT NOT NULL DEFAULT ''",
      "priv INTEGER NOT NULL DEFAULT 0",
      "ver INTEGER NOT NULL DEFAULT 1"
    ]) {
      try {
        ctx.storage.sql.exec(`ALTER TABLE repos ADD COLUMN ${col}`);
      } catch {
        // Column already exists
      }
    }

    // Optimize public repository listings.
    ctx.storage.sql.exec(`
      CREATE INDEX IF NOT EXISTS repos_public_idle
      ON repos(idle DESC)
      WHERE priv = 0;
    `);

    ctx.storage.sql.exec(`
      CREATE INDEX IF NOT EXISTS repos_public_name
      ON repos(name)
      WHERE priv = 0;
    `);
  }

  upsert(name: string, idle: number): void {
    this.ctx.storage.sql.exec(
      `INSERT INTO repos (name, idle, ver)
       VALUES (?, ?, ?)
       ON CONFLICT(name) DO UPDATE SET
         idle = excluded.idle,
         ver = ver + 1`,
      name,
      idle,
      Date.now()
    );
  }

  setConfig(name: string, cfg: RepoConfig, idle?: number): void {
    const cur = this.get(name);
    if (!cur) return;

    this.ctx.storage.sql.exec(
      `UPDATE repos
       SET desc = ?, owner = ?, section = ?, priv = ?,
           idle = ?, ver = ver + 1
       WHERE name = ?`,
      cfg.desc ?? cur.desc,
      cfg.owner ?? cur.owner,
      cfg.section ?? cur.section,
      cfg.priv === undefined ? cur.priv : cfg.priv ? 1 : 0,
      idle ?? cur.idle,
      name
    );
  }

  remove(name: string): void {
    this.ctx.storage.sql.exec(
      "DELETE FROM repos WHERE name = ?",
      name
    );
  }

  get(name: string): RepoInfo | null {
    const rows = this.ctx.storage.sql.exec<RepoInfo>(
      `SELECT name, desc, owner, section, priv, idle, ver
       FROM repos WHERE name = ? LIMIT 1`,
      name
    ).toArray();

    return rows[0] ?? null;
  }

  list(limit = 100, ns?: string): RepoInfo[] {
    const safeLimit = Math.max(1, Math.min(100, Math.floor(limit)));

    if (ns) {
      return this.ctx.storage.sql.exec<RepoInfo>(
        `SELECT name, desc, owner, section, priv, idle, ver
         FROM repos
         WHERE priv = 0 AND name >= ? AND name < ?
         ORDER BY idle DESC
         LIMIT ?`,
        `${ns}/`,
        `${ns}0`,
        safeLimit
      ).toArray();
    }

    return this.ctx.storage.sql.exec<RepoInfo>(
      `SELECT name, desc, owner, section, priv, idle, ver
       FROM repos
       WHERE priv = 0
       ORDER BY idle DESC
       LIMIT ?`,
      safeLimit
    ).toArray();
  }
}
