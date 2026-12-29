/* SPDX-License-Identifier: GPL-3.0-only */
import assert from "node:assert/strict";
import test from "node:test";
import { getLabels, resolveLanguage } from "../localize.mjs";

test("Home Assistant language, regional variants and explicit overrides", () => {
  assert.equal(resolveLanguage(undefined, "de-DE"), "de");
  assert.equal(resolveLanguage(undefined, "pt-BR"), "pt-br");
  assert.equal(resolveLanguage(undefined, "pt-PT"), "pt");
  assert.equal(resolveLanguage("cs", "en"), "cs");
  assert.equal(resolveLanguage(undefined, "ja"), "en");
  assert.equal(resolveLanguage(undefined, "constructor"), "en");
  assert.equal(resolveLanguage(undefined, undefined), "en");
  assert.notEqual(getLabels(resolveLanguage(undefined, "de")).loading, getLabels("en").loading);
  assert.equal(getLabels("unknown"), getLabels("en"));
});
