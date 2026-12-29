/* SPDX-License-Identifier: GPL-3.0-only */

import { readFile, writeFile } from "node:fs/promises";
import { build } from "esbuild";
import { minify } from "terser";

const { outputFiles } = await build({
  entryPoints: ["minmax-avg-bar-card_src.js"],
  bundle: true,
  format: "esm",
  write: false,
});
const { code } = await minify(outputFiles[0].text, { module: true });

const packages = ["lit", "lit-html", "lit-element", "@lit/reactive-element"];
const licenses = await Promise.all(
  packages.map((name) => readFile(`node_modules/${name}/LICENSE`, "utf8")),
);
const notices = [...new Set(licenses.map((license) => license.trim()))];
const { version } = JSON.parse(await readFile("package.json", "utf8"));
const sourceUrl = `https://github.com/VitisEK/minmax-avg-bar-card/tree/${version}`;
const banner = `/*! Project source is available under GPL-3.0-only at ${sourceUrl}\n\nBundled packages: ${packages.join(", ")}\n\n${notices.join("\n\n")}\n*/\n`;
const output = banner + code;
if (process.argv.includes("--check")) {
  const current = await readFile("minmax-avg-bar-card.js", "utf8");
  if (current !== output) throw new Error("Distribution is out of date; run npm run build");
} else {
  await writeFile("minmax-avg-bar-card.js", output);
}
