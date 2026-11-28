/**
 * ProviderIcon must not request a logo that does not exist.
 *
 * The map of bundled logos used to fall back to guessing `<icon>.webp` for any
 * provider absent from it. A custom provider — `bariska`, say — therefore asked
 * the gateway for `/assets/providers/bariska.webp`, got a 404, and only then
 * fell back to initials through `onError`. Every custom provider left a failed
 * request in the console and in the gateway's log for a logo nobody had.
 *
 * The contract now: an unknown icon renders initials and issues no request; a
 * known icon still renders its image.
 */
import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderMarkup } from "../helpers/render";
import { registerDom } from "../helpers/dom";
import { ProviderIcon } from "../../src/components/ProviderIcon";

registerDom();

describe("ProviderIcon", () => {
  test("an icon with no bundled logo renders initials and requests nothing", () => {
    const html = renderMarkup(createElement(ProviderIcon, { icon: "bariska", name: "bariska" }));

    expect(html).not.toContain("/assets/providers/");
    expect(html).toContain("BA");
  });

  test("an icon with a bundled logo still renders the image", () => {
    const html = renderMarkup(createElement(ProviderIcon, { icon: "anthropic", name: "Anthropic" }));

    // No leading slash: `import.meta.env.BASE_URL` is undefined outside a Vite
    // build, so the rendered prefix is "undefined". The path suffix is what the
    // contract is about.
    expect(html).toContain("assets/providers/anthropics.webp");
  });

  test("initials come from the display name, not the icon id", () => {
    const html = renderMarkup(createElement(ProviderIcon, { icon: "some-custom", name: "Mas Bix" }));
    expect(html).toContain("MB");
  });
});
