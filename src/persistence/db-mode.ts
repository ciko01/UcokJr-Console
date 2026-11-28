/** Database mode + data directory resolution. */
import { homedir } from "node:os";
import { join } from "node:path";

/** Which database backend the gateway boots against. */
export type DbMode = "full" | "lite";

/**
 * Reads `UCOKJR_DB_MODE`, which is required and has no default.
 *
 * It must not default to `full`: that leaves the same key carrying three
 * different answers, since `.env.example` ships `lite`, the `bun setup` prompt
 * offers `lite`, and an environment that sets nothing at all would boot
 * `full`. The third one is the one that bites — a clone without a `.env` comes
 * up in Full mode and then fails on a missing `DATABASE_URL`, when the
 * documented intent is the self-contained Lite path.
 *
 * Failing closed is the honest fix: the two modes are different databases with
 * different migration sets (`migrations/lite-sqlite3/` vs
 * `migrations/full-postgres/`), so guessing one silently picks which migrations
 * an operator's data is read against. `bun setup`, `scripts/install.sh`,
 * `.env.example`, and `docker-compose.yml` all set it explicitly,
 * so requiring it costs an existing deployment nothing.
 */
export function resolveDbMode(env: NodeJS.ProcessEnv = process.env): DbMode {
  const raw = env.UCOKJR_DB_MODE?.trim();
  if (!raw) {
    const setupCommand = env.UCOKJR_CONFIG_DIR ? "ucokjr setup" : "bun setup";
    const configHint = env.UCOKJR_CONFIG_DIR
      ? `the user's UcokJr config file under ${env.UCOKJR_CONFIG_DIR}`
      : ".env";
    throw new Error(
      `UCOKJR_DB_MODE is required and must be lite or full — run \`${setupCommand}\`, or set it in ${configHint} (lite is embedded SQLite; full needs DATABASE_URL)`,
    );
  }
  if (raw !== "full" && raw !== "lite") {
    throw new Error(`UCOKJR_DB_MODE must be lite or full (got "${env.UCOKJR_DB_MODE}")`);
  }
  return raw;
}

/**
 * Writable root for gateway-owned on-disk state (the SQLite database file, and
 * anything else that needs the disk later). `UCOKJR_DATA_DIR` wins; otherwise the
 * per-OS convention: `%APPDATA%\\UcokJr` on Windows, `~/Library/Application
 * Support/UcokJr` on macOS, `$XDG_DATA_HOME/UcokJr` (else
 * `~/.local/share/UcokJr`) on Linux.
 */
export function resolveDataDir(env: NodeJS.ProcessEnv = process.env): string {
  const override = env.UCOKJR_DATA_DIR?.trim();
  // Guard against a literal `"undefined"` value: a launcher that stringifies
  // a missing env var (`String(undefined)`) would otherwise make the gateway
  // write its state into a folder named `undefined/` in the CWD.
  if (override && override !== "undefined") return override;
  if (process.platform === "win32") {
    const roaming = env.APPDATA?.trim();
    if (roaming) return join(roaming, "UcokJr");
    return join(homedir(), ".ucokjr");
  }
  if (process.platform === "darwin") {
    return join(homedir(), "Library", "Application Support", "UcokJr");
  }
  const xdg = env.XDG_DATA_HOME?.trim();
  if (xdg) return join(xdg, "UcokJr");
  return join(homedir(), ".local", "share", "UcokJr");
}
