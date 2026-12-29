/* SPDX-License-Identifier: GPL-3.0-only */
import { readFile, readdir } from "node:fs/promises";
import assert from "node:assert/strict";
const languages = ["en", "de", "nl", "fr", "es", "it", "pl", "cs", "sv", "pt", "pt-BR", "nb", "da", "fi", "sk"];
const files = await readdir("translations");
assert.deepEqual(files.sort(), languages.map((language) => `${language}.json`).sort());
const english = JSON.parse(await readFile("translations/en.json", "utf8"));
const keys = Object.keys(english).sort();
for (const language of languages) {
  const dictionary = JSON.parse(await readFile(`translations/${language}.json`, "utf8"));
  assert.deepEqual(Object.keys(dictionary).sort(), keys, `${language}: translation keys differ`);
  for (const key of keys) assert.ok(typeof dictionary[key] === "string" && dictionary[key].trim(), `${language}: ${key} is empty`);
}
console.log(`Checked ${keys.length} keys in ${languages.length} languages.`);
