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
const banner = `/*! Bundled packages: ${packages.join(", ")}\n\n${notices.join("\n\n")}\n*/\n`;
await writeFile("minmax-avg-bar-card.js", banner + code);
