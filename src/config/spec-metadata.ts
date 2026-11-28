/**
 * Shared metadata for config docs and tests.
 *
 * `CONFIG_SPEC` declares the gateway's spec-driven variables. These constants
 * name the deliberate asymmetries around it so `.env.example`, the generated
 * reference, and the drift tests all project the same exception lists.
 */

/** Keys in `CONFIG_SPEC` that are intentionally absent from `.env.example`. */
export const SPEC_ONLY_ENV_EXAMPLE_KEYS: Readonly<Record<string, true>> = {
  // Setup wizard writes this directly; a sample would mislead copy/paste.
  UCOKJR_API_KEY: true,
  // Opt-in diagnostics; sampling them would nudge operators to enable them.
  UCOKJR_FORCED_GC: true,
  UCOKJR_RUNTIME_METRICS_INTERVAL_MS: true,
  // Advanced knobs documented in the generated configuration reference.
  UCOKJR_DISABLED_TASKS: true,
  // Install-identity directory; only operators who need a stable identity
  // across restarts touch it, and the reference covers it.
  UCOKJR_INSTALL_ID_DIR: true,
  // Provider-specific overrides. Readers live in `src/config/providers.ts`;
  // the majority of installs do not need them in the starter sample.
  UCOKJR_KIMI_OAUTH_HOST: true,
  UCOKJR_KIMI_QUOTA_BASE_URL: true,
  UCOKJR_GITHUB_ENTERPRISE_DOMAIN: true,
  UCOKJR_OPENCODE_UNAVAILABLE_FREE: true,
  // Same doctrine: provider-specific tuning knobs, documented in the generated
  // configuration reference rather than sampled for every install.
  UCOKJR_QODER_MIN_GAP_MS: true,
  UCOKJR_QODER_P4_WARN_STREAK: true,
  UCOKJR_CURSOR_CLIENT_VERSION: true,
  UCOKJR_CURSOR_HEARTBEAT_MS: true,
  UCOKJR_CURSOR_WIRE_TRACE: true,
  UCOKJR_ZCODE_AUTO_CLAIM: true,
  // Telemetry retention is deployment-level and documented in the reference.
  UCOKJR_TELEMETRY_RETENTION_DAYS: true,
  UCOKJR_TELEMETRY_PAYLOAD_MAX_BYTES: true,
};

/** Keys in `.env.example` that `CONFIG_SPEC` does not declare. */
export const ENV_EXAMPLE_ONLY_KEYS: Readonly<Record<string, true>> = {
  // Read outside `src/config/` by their owning modules.
  UCOKJR_DB_MODE: true,
  NODE_ENV: true,
  LOG_LEVEL: true,
  DATABASE_URL: true,
  DATABASE_POOL_MAX: true,
  DATABASE_POOL_IDLE_FLOOR: true,
  REDIS_URL: true,
  UCOKJR_DATA_DIR: true,
  UCOKJR_TELEMETRY_PAYLOAD_DIR: true,
  UCOKJR_CONFIG_DIR: true,
  DASHBOARD_PORT: true,
  VITE_BACKEND_URL: true,
  // Test-runner-only knob, not read by the gateway runtime.
  UCOKJR_TEST_JOBS: true,
};

/**
 * Operator-visible variables that are intentionally outside `CONFIG_SPEC` and
 * therefore omitted from the generated configuration reference.
 */
export const CONFIG_REFERENCE_EXTERNAL_VARIABLES = [
  "UCOKJR_DB_MODE",
  "DATABASE_URL",
  "REDIS_URL",
  "NODE_ENV",
  "LOG_LEVEL",
  "DATABASE_POOL_MAX",
  "DATABASE_POOL_IDLE_FLOOR",
  "UCOKJR_DATA_DIR",
  "UCOKJR_TELEMETRY_PAYLOAD_DIR",
  "UCOKJR_CONFIG_DIR",
  "DASHBOARD_PORT",
  "VITE_BACKEND_URL",
  "UCOKJR_TEST_DATABASE_URL",
  "UCOKJR_TEST_JOBS",
  "UCOKJR_REDIS_URL",
] as const;
