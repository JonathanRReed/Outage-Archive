import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import { satisfies } from "semver";

const astroRequire = createRequire(import.meta.resolve("astro/assets/services/sharp"));
const rootRequire = createRequire(import.meta.url);

const isPatchedDecoder = (versions) =>
  satisfies(versions.sharp, ">=0.35.5") && satisfies(versions.heif, ">=1.23.3");

test("Astro resolves the patched Sharp and libheif decoder", () => {
  const astroSharp = astroRequire("sharp");

  assert.equal(astroRequire.resolve("sharp"), rootRequire.resolve("sharp"));
  assert.ok(isPatchedDecoder(astroSharp.versions));
});
