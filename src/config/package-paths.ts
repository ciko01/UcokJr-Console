import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, resolve } from "node:path";

/**
 * Absolute root containing package assets. A compiled Bun executable has a
 * virtual `import.meta.dir` (`B:/~BUN/root/ucokjr`), so the value is resolved in
 * this order:
 *
 *   1. `UCOKJR_PACKAGE_ROOT` — the explicit override. The npm launcher and the
 *      installers set it; it always wins.
 *   2. The directory holding the executable, when it actually carries the
 *      assets. A standalone release download (a bare binary with `migrations/`
 *      beside it) has no launcher to set the variable, so without this step it
 *      fell through to the virtual path and died with
 *      `ENOENT: scandir 'B:\migrations\lite-sqlite3'`.
 *   3. `import.meta.dir/../..` — the checkout layout, unchanged for dev.
 *
 * The check in step 2 is a real filesystem probe, not a guess about the layout:
 * a binary dropped somewhere with no assets beside it must not claim that
 * directory as the root, or the failure moves from "cannot find migrations" to
 * "cannot find migrations in a directory that exists", which is harder to read.
 */
function resolvePackageRoot(
  moduleDir: string,
  configuredRoot: string | undefined,
  executablePath: string | undefined = process.execPath,
): string {
  const configured = configuredRoot?.trim();
  if (configured) return resolve(configured);

  if (executablePath) {
    const besideExecutable = dirname(executablePath);
    if (existsSync(resolve(besideExecutable, "migrations"))) return besideExecutable;
  }

  return resolve(moduleDir, "..", "..");
}

export const PACKAGE_ROOT = resolvePackageRoot(
  import.meta.dir,
  process.env.UCOKJR_PACKAGE_ROOT,
);

/** Resolve an asset shipped with the package. */
export function resolvePackagePath(...segments: string[]): string {
  return resolve(PACKAGE_ROOT, ...segments);
}

/** Outfile `bun build --compile` writes when no `--outfile` is given. */
export const DEFAULT_BINARY_OUTFILE = "dist/ucokjr";

/**
 * The artifact path `bun build --compile` actually writes for `outfile`.
 *
 * Bun appends `.exe` when it compiles for Windows, so the extensionless
 * `dist/ucokjr` handed to it never exists on that platform. This is the one
 * place that knows where the compiled binary lands; `scripts/build/` resolves
 * its target from here instead of re-deriving the name, because a launcher that
 * probed the requested path reported "run bun run build first" immediately
 * after a successful build.
 *
 * It sits in `src/config/` rather than `scripts/build/` because the launcher
 * ships in the npm package and `scripts/build/` does not: a shipped module that
 * imported the build script crashed every installed copy of `ujr` with
 * `Cannot find module '../build/compile'`.
 */
export function compiledBinaryPath(outfile: string = DEFAULT_BINARY_OUTFILE): string {
  return process.platform === "win32" && !outfile.toLowerCase().endsWith(".exe")
    ? `${outfile}.exe`
    : outfile;
}

/** User-writable directory for the npm-installed CLI's configuration. */
export function resolveUserConfigDir(env: NodeJS.ProcessEnv = process.env): string {
  if (process.platform === "win32") {
    const appData = env.APPDATA?.trim();
    return appData ? resolve(appData, "UcokJr") : resolve(homedir(), ".ucokjr");
  }
  if (process.platform === "darwin") {
    return resolve(homedir(), "Library", "Application Support", "UcokJr");
  }
  const xdgConfigHome = env.XDG_CONFIG_HOME?.trim();
  return xdgConfigHome
    ? resolve(xdgConfigHome, "UcokJr")
    : resolve(homedir(), ".config", "UcokJr");
}
