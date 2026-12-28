/* SPDX-License-Identifier: GPL-3.0-only */

import assert from "node:assert/strict";
import test from "node:test";
import {
  dateAxisLabel, dateHoverTitle, fahrenheitThresholds, readingForColor, recorderWindow,
} from "../card-behavior.mjs";
import { createEditorSchema, detailRows } from "../card-editor.mjs";

test("Fahrenheit preset and statistic colors keep existing configuration behavior", () => {
  const palette = ["purple", "blue", "green", "yellow", "orange", "red"];
  const thresholds = fahrenheitThresholds(palette);
  assert.deepEqual(thresholds.map(({ lt }) => lt), [5, 32, 68, 77, 86, 999]);
  assert.deepEqual(thresholds.map(({ color }) => color), palette);

  const point = { min: -4, mean: 0, max: 10 };
  assert.equal(readingForColor(point, "min"), -4);
  assert.equal(readingForColor(point, "average"), 0);
  assert.equal(readingForColor({ ...point, mean: null }, "average"), 10);
  assert.equal(readingForColor(point, "unknown"), 10);
});

test("rolling history honors period maps and aligns weekly ranges to local Mondays", () => {
  const now = new Date(2026, 0, 20, 13, 30, 42);
  const selection = { startIso: "2025-03-01T10:00:00Z", endIso: "2025-03-02T10:00:00Z" };
  assert.deepEqual(recorderWindow(selection, "day", {}, now), { ...selection, refreshWindow: null });
  assert.deepEqual(recorderWindow(selection, "week", {
    use_trailing: true,
    trailing_periods: { week: 2 },
  }, now), {
    startIso: new Date(2026, 0, 5).toISOString(),
    endIso: now.toISOString(),
    refreshWindow: Math.floor(now.getTime() / 60_000),
  });
  assert.equal(recorderWindow(null, "day", { use_trailing: true, trailing_periods: "3" }, now).startIso,
    new Date(2026, 0, 17).toISOString());
  assert.equal(recorderWindow(null, "day", { use_trailing: true, trailing_periods: 1e20 }, now).startIso,
    new Date(2026, 0, 13).toISOString());
});

test("hourly rolling history counts elapsed hours across the spring clock change", (context) => {
  const previousZone = process.env.TZ;
  process.env.TZ = "America/New_York";
  context.after(() => {
    if (previousZone === undefined) delete process.env.TZ;
    else process.env.TZ = previousZone;
  });

  const now = new Date("2026-03-08T03:30:00-04:00");
  const window = recorderWindow(null, "hour", { use_trailing: true, trailing_periods: 2 }, now);
  assert.equal(window.startIso, "2026-03-08T05:00:00.000Z");
  assert.equal(window.endIso, "2026-03-08T07:30:00.000Z");
});

test("date labels keep localized styles and daily details omit the next midnight", () => {
  const start = new Date(2026, 0, 26, 13, 15);
  const end = new Date(2026, 0, 26, 14, 15);
  assert.equal(dateAxisLabel(start, "month", 0, "en", "eu"), "January 2026");
  assert.equal(dateAxisLabel(start, "day", 0, "cs", "intl"), "26-Jan");
  assert.equal(dateHoverTitle(start, new Date(2026, 0, 27), "day", "eu", "cs"), "26. 1. 2026");
  assert.equal(dateHoverTitle(start, end, "hour", "intl", "cs"), "26-Jan 13:15–14:15");
});

test("editor selectors retain saved keys and tooltip rows retain max, average, min order", () => {
  const labels = {
    temperature: "Celsius", temperature_f: "Fahrenheit", beaufort: "Beaufort",
    eu: "European", intl: "International", max: "Max", avg: "Avg", min: "Min",
  };
  const selectors = Object.fromEntries(createEditorSchema(labels).map(({ name, selector }) => [name, selector]));
  assert.deepEqual(selectors.preset.select.options.map(({ value }) => value), ["temperature", "temperature_f", "beaufort"]);
  assert.deepEqual(selectors.date_format.select.options.map(({ value }) => value), ["eu", "intl"]);
  assert.deepEqual(selectors.trailing_periods.number, { min: 1, max: 365, step: 1, mode: "box" });
  const rows = detailRows(labels, { min: -2, mean: 0, max: 5 }, null, (value) => value ?? "–");
  assert.deepEqual(rows.map(({ label, value, comparisonValue }) => [label, value, comparisonValue]),
    [["Max", 5, "–"], ["Avg", 0, "–"], ["Min", -2, "–"]]);
});
