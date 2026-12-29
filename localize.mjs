/* SPDX-License-Identifier: GPL-3.0-only */

import l0 from "./translations/en.json" with { type: "json" };
import l1 from "./translations/de.json" with { type: "json" };
import l2 from "./translations/nl.json" with { type: "json" };
import l3 from "./translations/fr.json" with { type: "json" };
import l4 from "./translations/es.json" with { type: "json" };
import l5 from "./translations/it.json" with { type: "json" };
import l6 from "./translations/pl.json" with { type: "json" };
import l7 from "./translations/cs.json" with { type: "json" };
import l8 from "./translations/sv.json" with { type: "json" };
import l9 from "./translations/pt.json" with { type: "json" };
import l10 from "./translations/pt-BR.json" with { type: "json" };
import l11 from "./translations/nb.json" with { type: "json" };
import l12 from "./translations/da.json" with { type: "json" };
import l13 from "./translations/fi.json" with { type: "json" };
import l14 from "./translations/sk.json" with { type: "json" };

const dictionaries = { "en": l0, "de": l1, "nl": l2, "fr": l3, "es": l4, "it": l5, "pl": l6, "cs": l7, "sv": l8, "pt": l9, "pt-br": l10, "nb": l11, "da": l12, "fi": l13, "sk": l14 };
const labels = Object.fromEntries(Object.entries(dictionaries).map(([language, dictionary]) => [
  language, Object.freeze({ ...dictionaries.en, ...Object.fromEntries(
    Object.entries(dictionary).filter(([, value]) => typeof value === "string" && value.trim()),
  ) }),
]));

export function resolveLanguage(configured, hassLanguage) {
  const requested = String(configured || hassLanguage || "en").replaceAll("_", "-").toLowerCase();
  if (Object.hasOwn(labels, requested)) return requested;
  const base = requested.split("-")[0];
  return Object.hasOwn(labels, base) ? base : "en";
}

export function getLabels(language) {
  return Object.hasOwn(labels, language) ? labels[language] : labels.en;
}
