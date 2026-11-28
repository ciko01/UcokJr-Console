/**
 * Kiro import identity: a batch of accounts must not collapse into one row.
 *
 * The bug this pins: `importRefreshToken` reported the stock family label
 * (`"Imported Kiro session"`) as `accountLabel`. The console stores that label
 * as the re-login fingerprint, so every imported account hashed to the same
 * value and the unique identity index treated account #2 … #N as a re-login of
 * #1 — the batch silently replaced the same row thirty times. A stock label is
 * display text, never an identity, so the import must omit it and let the
 * operator's label stand in.
 */
import { describe, expect, test } from "bun:test";
import { isKiroStockLabel, kiroDefaultLabel, KIRO_DEFAULT_LABELS } from "../../src/providers/integrations/kiro/kiro-oauth";
import { oauthIdentityFingerprint } from "../../src/console/providers/oauth/routes";

describe("isKiroStockLabel", () => {
  test("every family fallback is a stock label", () => {
    for (const method of ["google", "github", "builder-id", "idc", "external_idp", "imported", "api_key"] as const) {
      expect(isKiroStockLabel(kiroDefaultLabel(method))).toBe(true);
    }
    expect(KIRO_DEFAULT_LABELS.size).toBe(7);
  });

  test("a resolved identity is not a stock label", () => {
    expect(isKiroStockLabel("andi677@tools-rizstore.com")).toBe(false);
    expect(isKiroStockLabel("some operator rename")).toBe(false);
  });

  test("an absent label counts as unresolved", () => {
    expect(isKiroStockLabel(undefined)).toBe(true);
    expect(isKiroStockLabel("")).toBe(false);
  });
});

describe("import identity fingerprint", () => {
  const base = { access: "a", refresh: "refresh-token", expiresAt: new Date(0) } as const;

  test("the stock label collapses distinct accounts — the bug being fixed", () => {
    const a = oauthIdentityFingerprint({ ...base, providerId: "kiro", label: kiroDefaultLabel("imported") });
    const b = oauthIdentityFingerprint({ ...base, providerId: "kiro", label: kiroDefaultLabel("imported") });
    expect(a).toBe(b);
  });

  test("per-account labels keep distinct rows", () => {
    const fingerprints = new Set(
      ["andi677@tools-rizstore.com", "nugroho2981@01petang.web.id", "wijaya1472@01petang.web.id"].map((label) =>
        oauthIdentityFingerprint({ ...base, providerId: "kiro", label }),
      ),
    );
    expect(fingerprints.size).toBe(3);
  });
});
