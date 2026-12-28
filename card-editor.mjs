/* SPDX-License-Identifier: GPL-3.0-only */

function numberSelector(min, max, step) {
  return { number: { min, max, step, mode: "box" } };
}

function dropdownSelector(labels, values, labelPrefix = "") {
  return {
    select: {
      mode: "dropdown",
      options: values.map((value) => ({ value, label: labels[`${labelPrefix}${value}`] })),
    },
  };
}

export function createEditorSchema(labels) {
  return [
    { name: "name", selector: { text: {} } },
    { name: "entity", selector: { entity: { domain: "sensor" } } },
    { name: "height", selector: numberSelector(240, 600, 10) },
    { name: "preset", selector: dropdownSelector(labels, ["temperature", "temperature_f", "beaufort"]) },
    { name: "color_by", selector: dropdownSelector(labels, ["max", "average", "min"], "color_by_") },
    { name: "bar_color_mode", selector: dropdownSelector(labels, ["solid", "gradient"], "color_mode_") },
    { name: "decimals", selector: numberSelector(0, 3, 1) },
    { name: "y_padding_ratio", selector: numberSelector(0, 0.25, 0.01) },
    { name: "date_format", selector: dropdownSelector(labels, ["eu", "intl"]) },
    { name: "show_x_labels", selector: { boolean: {} } },
    { name: "show_y_labels", selector: { boolean: {} } },
    { name: "show_y_unit", selector: { boolean: {} } },
    { name: "listen_energy_date_selection", selector: { boolean: {} } },
    { name: "collection_key", selector: { text: {} } },
    { name: "shared_period_mode", selector: { boolean: {} } },
    { name: "default_ws_period", selector: dropdownSelector(labels, ["hour", "day", "week", "month"]) },
    { name: "use_trailing", selector: { boolean: {} } },
    { name: "trailing_periods", selector: numberSelector(1, 365, 1) },
    { name: "debug", selector: { boolean: {} } },
  ];
}

export function detailRows(labels, primary, comparison, formatValue) {
  const statistics = [
    { label: labels.max, key: "max" },
    { label: labels.avg, key: "mean" },
    { label: labels.min, key: "min" },
  ];

  return statistics.map(({ label, key }) => ({
    label,
    value: formatValue(primary?.[key]),
    comparisonValue: formatValue(comparison?.[key]),
  }));
}
