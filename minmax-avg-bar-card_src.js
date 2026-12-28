/* eslint-disable no-console */

import { guard } from "lit/directives/guard.js";
import { styleMap } from "lit/directives/style-map.js";

import { LitElement, html, css, svg, nothing } from "lit";

const MMAB_VERSION = "1.3.7";
console.info(`[MMAB] v${MMAB_VERSION} loaded`);

// ---- Helper: Find HA's built-in Energy Data Collection ----
const ENERGY_COLLECTION_KEY_PREFIX = "energy_";
const energyConnectionKeys = (hass, collectionKey) => {
  const keys = [];
  if (collectionKey) keys.push(`_${collectionKey}`);
  if (hass?.panelUrl) keys.push(`_${ENERGY_COLLECTION_KEY_PREFIX}${hass.panelUrl}`);
  keys.push("_energy");
  for (const key of Object.keys(hass?.connection || {})) {
    if (key.startsWith("_energy") && !keys.includes(key)) keys.push(key);
  }
  return keys;
};
const getEnergyDataCollection = (hass, collectionKey) => {
  if (!hass?.connection) return null;
  for (const key of energyConnectionKeys(hass, collectionKey)) {
    const collection = hass.connection[key];
    if (collection?.start && collection?.end) return collection;
    if (collection && typeof collection.subscribe === "function") return collection;
  }
  return null;
};

const STRINGS = {
  cs: {
    missing: "Chybí konfigurace – zadej entitu.",
    loading: "Načítání statistik…", empty: "Pro toto období nejsou dostupné statistiky.",
    fetch_error: "Statistiky se nepodařilo načíst.",
    chart: "Graf minima, maxima a průměru",
    chart_help: "Šipkami doleva a doprava vyber období. Klávesou Escape skryj podrobnosti.",
    current: "Zvolené období", comparison: "Srovnávací období", missing_bin: "Bez hodnot",
    min: "Min", max: "Max", avg: "Průměr",
    thresholds: "Barevné rozsahy", thresholds_by: "podle", add: "Přidat",
    remove: "Odebrat rozsah", lt: "méně než", color: "barva", choose_color: "Vybrat barvu",
    days: "Dny", months: "Měsíce", weeks: "Týdny",
    name: "Název", entity: "Entita", height: "Výška grafu", preset: "Přednastavený styl",
    temperature: "Teplota (°C)", temperature_f: "Teplota (°F)", beaufort: "Vítr (Beaufort)",
    color_by: "Barva podle", color_by_max: "Maximum", color_by_average: "Průměr", color_by_min: "Minimum",
    bar_color_mode: "Výplň baru", color_mode_solid: "Jedna barva", color_mode_gradient: "Plynulý přechod",
    decimals: "Desetinná místa", y_padding_ratio: "Odstup hodnot od okraje grafu",
    date_format: "Formát data", eu: "Evropský (26. 1.)", intl: "Mezinárodní (26-Jan)",
    show_x_labels: "Popisky osy X", show_y_labels: "Popisky osy Y", show_y_unit: "Jednotka osy Y",
    listen_energy_date_selection: "Přebírat období z panelu Energie", collection_key: "Klíč kolekce",
    shared_period_mode: "Sdílet zobrazení období", default_ws_period: "Výchozí interval",
    hour: "Po hodinách", day: "Po dnech", week: "Po týdnech", month: "Po měsících",
    use_trailing: "Posuvné období", trailing_periods: "Počet období", debug: "Ladění",
  },
  en: {
    missing: "Missing config – provide an entity.",
    loading: "Loading statistics…", empty: "No statistics for this period.",
    fetch_error: "Could not load statistics.",
    chart: "Minimum, maximum and average chart",
    chart_help: "Use the left and right arrow keys to select a period. Press Escape to hide the details.",
    current: "Selected period", comparison: "Comparison period", missing_bin: "No values",
    min: "Min", max: "Max", avg: "Avg",
    thresholds: "Color ranges", thresholds_by: "by", add: "Add",
    remove: "Remove range", lt: "less than", color: "color", choose_color: "Choose color",
    days: "Days", months: "Months", weeks: "Weeks",
    name: "Name", entity: "Entity", height: "Chart height", preset: "Style preset",
    temperature: "Temperature (°C)", temperature_f: "Temperature (°F)", beaufort: "Wind (Beaufort)",
    color_by: "Color by", color_by_max: "Maximum", color_by_average: "Average", color_by_min: "Minimum",
    bar_color_mode: "Bar fill", color_mode_solid: "Single color", color_mode_gradient: "Smooth gradient",
    decimals: "Decimal places", y_padding_ratio: "Chart value padding",
    date_format: "Date format", eu: "European (26. 1.)", intl: "International (26-Jan)",
    show_x_labels: "Show X-axis labels", show_y_labels: "Show Y-axis labels", show_y_unit: "Show Y-axis unit",
    listen_energy_date_selection: "Use the Energy dashboard period", collection_key: "Collection key",
    shared_period_mode: "Share period display", default_ws_period: "Default interval",
    hour: "Hourly", day: "Daily", week: "Weekly", month: "Monthly",
    use_trailing: "Trailing period", trailing_periods: "Number of periods", debug: "Debugging",
  },
};
const EMPTY_POINTS = Object.freeze([]);

function validatedColor(value, fallback = "") {
  return globalThis.CSS?.supports("color", value) ? value : fallback;
}

// -------------------- PRESETS DEFINITION --------------------
const PRESETS = {
  temperature: [
    { lt: -15, color: "#b968f4" }, // purple
    { lt: 0,   color: "#039be5" }, // blue
    { lt: 20,  color: "#43a047" }, // green
    { lt: 25,  color: "#fdd835" }, // yellow
    { lt: 30,  color: "#fb8c00" }, // orange
    { lt: 999, color: "#e53935" }, // red
  ],
  temperature_f: [
    { lt: 5,   color: "#b968f4" }, // purple (very cold)
    { lt: 32,  color: "#039be5" }, // blue (freezing)
    { lt: 68,  color: "#43a047" }, // green (comfortable)
    { lt: 77,  color: "#fdd835" }, // yellow (warm)
    { lt: 86,  color: "#fb8c00" }, // orange (hot)
    { lt: 999, color: "#e53935" }, // red (very hot)
  ],
  beaufort: [
    { lt: 1,   color: "#2196F3" }, // 0: Calm
    { lt: 5,   color: "#64B5F6" }, // 1: Light Air
    { lt: 11,  color: "#4DD0E1" }, // 2: Light Breeze
    { lt: 19,  color: "#4CAF50" }, // 3: Gentle Breeze
    { lt: 28,  color: "#8BC34A" }, // 4: Moderate Breeze
    { lt: 38,  color: "#CDDC39" }, // 5: Fresh Breeze
    { lt: 49,  color: "#FFEB3B" }, // 6: Strong Breeze
    { lt: 61,  color: "#FFC107" }, // 7: Near Gale
    { lt: 74,  color: "#FF9800" }, // 8: Gale
    { lt: 88,  color: "#FF5722" }, // 9: Strong Gale
    { lt: 102, color: "#F44336" }, // 10: Storm
    { lt: 117, color: "#D32F2F" }, // 11: Violent Storm
    { lt: 999, color: "#B71C1C" }, // 12: Hurricane
  ]
};

// -------------------- Helpers & Date Math --------------------
const pad2 = (n) => String(n).padStart(2, "0");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// DST-SAFE DATE MATH
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);

const addHours = (d, n) => {
    const copy = new Date(d);
    copy.setTime(copy.getTime() + n * 3600 * 1000);
    return copy;
};

const addDays = (d, n) => {
    const copy = new Date(d);
    copy.setDate(copy.getDate() + n);
    return copy;
};

const addMonths = (d, n) => {
    const copy = new Date(d);
    copy.setMonth(copy.getMonth() + n);
    return copy;
};

const MONTH_ABBR = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function formatDateDM(d, fmt = 'eu') {
  if (fmt === 'intl') return `${d.getDate()}-${MONTH_ABBR[d.getMonth()]}`;
  return `${d.getDate()}. ${d.getMonth() + 1}.`;
}
function formatDateDMY(d, fmt = 'eu') {
  if (fmt === 'intl') return `${d.getDate()}-${MONTH_ABBR[d.getMonth()]}-${d.getFullYear()}`;
  return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`;
}
function formatTimeHM(d) { return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; }

function niceTicks(minV, maxV, tickCount = 6) {
  if (!isFinite(minV) || !isFinite(maxV) || minV === maxV) {
    const v = isFinite(minV) ? minV : 0;
    return { min: v - 1, max: v + 1, step: 1, ticks: [v - 1, v, v + 1] };
  }
  const span = maxV - minV;
  const rawStep = span / Math.max(1, (tickCount - 1));
  const pow10 = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const err = rawStep / pow10;
  let step;
  if (err >= 7.5) step = 10 * pow10;
  else if (err >= 3.5) step = 5 * pow10;
  else if (err >= 1.5) step = 2 * pow10;
  else step = 1 * pow10;
  const niceMin = Math.floor(minV / step) * step;
  const niceMax = Math.ceil(maxV / step) * step;
  const ticks = [];
  for (let v = niceMin; v <= niceMax + step * 0.5; v += step) ticks.push(v);
  return { min: niceMin, max: niceMax, step, ticks };
}

function resolvePresetThresholds(preset) {
  return Object.hasOwn(PRESETS, preset) ? PRESETS[preset] : PRESETS.temperature;
}

function normalizeThresholds(thresholds, preset) {
  return (Array.isArray(thresholds) && thresholds.length ? thresholds : resolvePresetThresholds(preset))
    .map((threshold) => {
      const color = String(threshold?.color ?? "").trim();
      return {
        lt: Number(threshold?.lt),
        color: color && validatedColor(color, "var(--primary-color)"),
      };
    })
    .filter((threshold) => Number.isFinite(threshold.lt) && threshold.color)
    .sort((a, b) => a.lt - b.lt);
}

function finiteStatistic(value) {
  if (typeof value !== "number" && (typeof value !== "string" || !value.trim())) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function validPeriod(period) {
  const value = String(period || "day").toLowerCase();
  return ["hour", "day", "week", "month"].includes(value) ? value : "day";
}

function resolvePeriod(basePeriod, periodMode) {
  const period = validPeriod(basePeriod);
  return periodMode === "week" && (period === "day" || period === "month") ? "week" : period;
}

function resolveTrailingCount(value, period) {
  const defaults = { hour: 24, day: 7, week: 4, month: 12 };
  const count = finiteStatistic(value != null && typeof value === "object" ? value[period] : value);
  return Number.isInteger(count) && count > 0 ? count : defaults[period];
}

function trailingStart(now, period, count) {
  if (period === "hour") {
    const currentHour = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), 0, 0, 0);
    return addHours(currentHour, -count);
  }
  if (period === "month") {
    const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return addMonths(currentMonth, -count);
  }
  if (period === "week") {
    const daysToMonday = (now.getDay() + 6) % 7;
    return addDays(startOfDay(addDays(now, -daysToMonday)), -count * 7);
  }
  return addDays(startOfDay(now), -count);
}

function colorForValue(v, thresholds) {
  if (!isFinite(v)) return "var(--disabled-text-color)";
  for (const t of thresholds) if (v < t.lt) return t.color;
  return thresholds.length ? thresholds[thresholds.length - 1].color : "var(--primary-color)";
}

function gradientStopsForRange(minV, maxV, thresholds) {
  if (!isFinite(minV) || !isFinite(maxV)) return [];
  const lo = Math.min(minV, maxV);
  const hi = Math.max(minV, maxV);
  const span = hi - lo;
  if (span <= 0) return [];
  const stops = [
    { offset: 0, color: colorForValue(lo, thresholds) },
  ];
  for (const t of thresholds) {
    if (t.lt > lo && t.lt < hi) {
      stops.push({ offset: ((t.lt - lo) / span) * 100, color: t.color });
    }
  }
  stops.push({ offset: 100, color: colorForValue(hi, thresholds) });
  return stops;
}

function normalizeIso(v) {
  if (v == null || v === "") return "";
  if (v instanceof Date) return v.toISOString();
  if (typeof v?.toJSDate === "function") {
    try {
      const d = v.toJSDate();
      if (d instanceof Date && !isNaN(d)) return d.toISOString();
    } catch {}
  }
  if (typeof v?.toISOString === "function") {
    try { return v.toISOString(); } catch {}
  }
  if (typeof v === "number") {
    const d = new Date(v);
    return isNaN(d) ? "" : d.toISOString();
  }
  if (typeof v?.valueOf === "function") {
    const raw = v.valueOf();
    if (typeof raw === "number" && isFinite(raw)) {
      const d = new Date(raw);
      if (!isNaN(d)) return d.toISOString();
    }
  }
  return String(v);
}

function normalizeRange(start, end) {
  const startIso = normalizeIso(start);
  const endIso = normalizeIso(end);
  if (!startIso || !endIso) return null;
  const s = new Date(startIso);
  const e = new Date(endIso);
  if (isNaN(s) || isNaN(e)) return null;
  return { startIso, endIso, start: s, end: e };
}

function extractMainRange(data) {
  const source =
    data?.period ??
    data?.range ??
    data?.date_selection ??
    data?.dateSelection ??
    data?.energy_date_selection ??
    data?.energyDateSelection ??
    data;
  const start =
    source?.start ??
    source?.start_time ??
    source?.startTime ??
    source?.start_date ??
    source?.startDate ??
    source?.from ??
    data?.start ??
    data?.start_time ??
    data?.startTime ??
    data?.start_date ??
    data?.startDate ??
    data?.from;
  const end =
    source?.end ??
    source?.end_time ??
    source?.endTime ??
    source?.end_date ??
    source?.endDate ??
    source?.to ??
    data?.end ??
    data?.end_time ??
    data?.endTime ??
    data?.end_date ??
    data?.endDate ??
    data?.to;
  const norm = normalizeRange(start, end);
  return norm ? { startIso: norm.startIso, endIso: norm.endIso, start: norm.start, end: norm.end } : null;
}

function extractCompareRange(data) {
  const c = data?.compare || data?.compare_range || data?.compareRange || data?.compare_period || data?.comparePeriod;
  const start = c?.start ?? c?.start_time ?? c?.startTime ?? data?.compare_start ?? data?.compareStart ?? data?.startCompare ?? data?.compare_from ?? data?.compareFrom;
  const end = c?.end ?? c?.end_time ?? c?.endTime ?? data?.compare_end ?? data?.compareEnd ?? data?.endCompare ?? data?.compare_to ?? data?.compareTo;
  const norm = normalizeRange(start, end);
  return norm ? { startIso: norm.startIso, endIso: norm.endIso } : null;
}

function inferWsPeriodFromRange(range) {
  if (!range?.start || !range?.end) return "day";
  const diffHours = (range.end - range.start) / (1000 * 3600);
  if (diffHours <= 48) return "hour";
  if (diffHours <= 35 * 24) return "day";
  return "month";
}

// --- Tooltip bin end calculation ---
function estimateBinEnd(points, idx, wsPeriod) {
  const p = points[idx];
  if (!p?.start) return null;
  if (idx < points.length - 1 && points[idx + 1]?.start) return points[idx + 1].start;
  const s = p.start;
  if (wsPeriod === "hour") return addHours(s, 1);
  if (wsPeriod === "day") return addDays(s, 1);
  if (wsPeriod === "week") return addDays(s, 7);
  if (wsPeriod === "month") return addMonths(s, 1);
  return addDays(s, 1);
}

function formatRangeTitle(start, end, wsPeriod, fmt = 'eu', lang = 'en') {
  if (!start) return "";
  if (!end) return formatDateDMY(start, fmt);
  if (wsPeriod === "hour") {
    const sameDay = start.toDateString() === end.toDateString();
    if (sameDay) return `${formatDateDM(start, fmt)} ${formatTimeHM(start)}–${formatTimeHM(end)}`;
    return `${formatDateDMY(start, fmt)} ${formatTimeHM(start)} – ${formatDateDMY(end, fmt)} ${formatTimeHM(end)}`;
  }
  // For day period, show just the single date (the bin end is next day's midnight, not a range)
  if (wsPeriod === "day") return formatDateDMY(start, fmt);
  // For month period, show just the month
  if (wsPeriod === "month") {
    try {
      return new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(start);
    } catch { return formatDateDMY(start, fmt); }
  }
  // For week period, show the date range
  const sameDate = start.toDateString() === end.toDateString();
  return sameDate ? formatDateDMY(start, fmt) : `${formatDateDM(start, fmt)}–${formatDateDM(end, fmt)}`;
}

function isoWeekYear(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
  return { year: date.getUTCFullYear(), week: weekNo };
}

function formatHoverHeader(start, end, wsPeriod, fmt, lang) {
  if (!start) return { top: "", bottom: "" };
  if (wsPeriod === "week") {
    const w = isoWeekYear(start);
    return { top: `${w.year} / W${pad2(w.week)}`, bottom: formatRangeTitle(start, end, wsPeriod, fmt, lang) };
  }
  if (wsPeriod === "month") {
    return { top: String(start.getFullYear()), bottom: formatRangeTitle(start, end, wsPeriod, fmt, lang) };
  }
  return { top: formatRangeTitle(start, end, wsPeriod, fmt, lang), bottom: "" };
}

// --- X-LABEL FORMATTER (Localized) ---
function formatXLabel(start, wsPeriod, idx, lang = 'cs', fmt = 'eu') {
  if (!start) return "";

  if (wsPeriod === "month") {
    const isYearStart = idx === 0 || start.getMonth() === 0;
    try {
        if (isYearStart) {
            return new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(start);
        } else {
            return new Intl.DateTimeFormat(lang, { month: 'long' }).format(start);
        }
    } catch (e) {
        return `${pad2(start.getMonth() + 1)}/${String(start.getFullYear()).slice(-2)}`;
    }
  }

  if (wsPeriod === "hour") return `${pad2(start.getHours())}:00`;
  if (wsPeriod === "day") return formatDateDM(start, fmt);
  if (wsPeriod === "week") return formatDateDM(start, fmt);

  return formatDateDM(start, fmt);
}

// ------------------ MAIN CARD CLASS ------------------
class MinMaxAvgBarCard extends LitElement {
  static get properties() {
    return {
      hass: {},
      _config: {},
      _data: { state: true },
      _err: { state: true },
      _loading: { state: true },
      _hover: { state: true },
      _size: { state: true },
      _selection: { state: true },
      _compareSelection: { state: true },
      _compareData: { state: true },
      _periodMode: { state: true },
    };
  }

  constructor() {
    super();
    this._size = { w: 900, h: 320 };
    this._selection = { startIso: "", endIso: "", wsPeriod: "" };
    this._compareSelection = { startIso: "", endIso: "", wsPeriod: "" };
    this._compareData = null;
    this._periodMode = "month";
    this.__ro = null;
    this._energySubscription = null;
    this._energyLookupTimer = null;
    this._energyLookupExhausted = false;
    this.__lastFetchKey = "";
    this.__lastCompareFetchKey = "";
    this.__pendingStats = new Map();
    this.__statsRequest = null;
    this.__sharedPeriodHandler = null;
    this.__activeThresholds = PRESETS.temperature;
    this.__intersectionObserver = null;
    this.__isVisible = typeof IntersectionObserver === "undefined";
    this.__visibilityUpdate = false;
  }

  static get styles() {
    return css`
      :host {
        display: block;
        content-visibility: auto;
        contain-intrinsic-size: auto 400px;
        color: var(--primary-text-color);
        --mmab-padding: 16px;
        --mmab-height: 320px;
        --mmab-grid: rgba(255, 255, 255, 0.1);
        --mmab-grid-strong: rgba(255, 255, 255, 0.2);
        --mmab-axis: var(--secondary-text-color);
        --mmab-fill-opacity: 0.3;
        --mmab-stroke-opacity: 1;
        --mmab-stroke-width: 2;
        --mmab-avg-stroke: #ffffff;
        --mmab-bar-radius: 4;
        --mmab-compare-fill-opacity: 0.18;
        --mmab-compare-stroke: rgba(200, 200, 200, 0.7);
        --mmab-compare-stroke-opacity: 0.4;
        --mmab-compare-stroke-width: 1;
        --mmab-compare-stroke-dash: 3 3;
        --mmab-font-tick: 11px;
        --mmab-font-x: 11px;
        --mmab-font-unit: 11px;
        --mmab-tooltip-bg: var(--card-background-color);
        --mmab-tooltip-border: var(--divider-color);
        --mmab-hover-line: var(--primary-color, #039be5);
        --mdc-typography-font-family: var(--font-family, Roboto, sans-serif);
      }
      ha-card { height: 100%; display: flex; flex-direction: column; }
      .wrap { padding: var(--mmab-padding); flex: 1; box-sizing: border-box; }

      .head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 20px; }
      .title { font-weight: 500; font-size: 16px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .head-actions { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 8px; }

      .toggles { display: flex; background: rgba(120,120,120,0.2); border-radius: 16px; padding: 2px; }
      .toggle-btn {
        appearance: none;
        background: none;
        border: 0;
        padding: 4px 12px;
        font: inherit;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        border-radius: 14px;
        color: var(--secondary-text-color);
        transition: all 0.2s ease;
      }
      .toggle-btn.active {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        box-shadow: 0 1px 3px rgba(0,0,0,0.2);
      }
      .toggle-btn:focus-visible, .chart:focus-visible {
        outline: 2px solid var(--primary-color, #039be5);
        outline-offset: 2px;
      }
      @media (max-width: 520px) {
        .head { align-items: flex-start; }
        .head-actions { max-width: 100%; }
        .toggle-btn { padding: 4px 9px; }
      }

      .chart { position: relative; height: var(--mmab-height); width: 100%; }
      .chart-status {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        padding: 16px;
        color: var(--secondary-text-color);
        text-align: center;
        pointer-events: none;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }

      svg { width: 100%; height: 100%; display: block; overflow: visible; }
      svg text, svg line, svg rect { pointer-events: none; }

      .tickText { fill: var(--mmab-axis); font-size: var(--mmab-font-tick); font-family: var(--mdc-typography-font-family); }
      .xText { fill: var(--mmab-axis); font-size: var(--mmab-font-x); font-family: var(--mdc-typography-font-family); }

      .gridH { stroke: var(--mmab-grid); stroke-width: 1px; shape-rendering: crispEdges; }
      .gridHStrong { stroke: var(--mmab-grid-strong); stroke-width: 1px; shape-rendering: crispEdges; }
      .gridV { stroke: var(--mmab-grid); stroke-width: 1px; shape-rendering: crispEdges; stroke-dasharray: 2 2; }

      .hoverLine {
        stroke: var(--mmab-hover-line);
        stroke-width: 1px;
        stroke-dasharray: 4 3;
        shape-rendering: crispEdges;
        opacity: 0.9;
      }

      .bar {
        fill-opacity: var(--mmab-fill-opacity);
        stroke-opacity: var(--mmab-stroke-opacity);
        stroke-width: var(--mmab-stroke-width);
      }
      .bar.active { fill-opacity: 0.5; }

      .compareBar {
        fill-opacity: var(--mmab-compare-fill-opacity);
        stroke-opacity: var(--mmab-compare-stroke-opacity);
        stroke-width: var(--mmab-compare-stroke-width);
        stroke-dasharray: var(--mmab-compare-stroke-dash);
      }

      .avgLine { stroke: var(--mmab-avg-stroke); stroke-width: 1.5; }
      .avgLineCompare { stroke: var(--mmab-avg-stroke); stroke-width: 1.5; opacity: 0.5; }

      .overlay { fill: transparent; cursor: crosshair; }

      .yUnit { fill: var(--mmab-axis); font-size: var(--mmab-font-unit); font-weight: 500; }

      .tooltip {
        position: absolute;
        pointer-events: none;
        background: rgba(45, 45, 45, 0.95);
        border: 1px solid rgba(255,255,255,0.1);
        color: #fff;
        border-radius: 4px;
        padding: 8px;
        box-sizing: border-box;
        min-width: min(168px, 100%);
        max-width: 100%;
        transform: translate(-50%, -115%);
        box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        font-size: 12px;
        z-index: 10;
      }
      .tooltip.below { transform: translate(-50%, 8px); }
      .tt-grid {
        display: grid;
        grid-template-columns: auto auto auto;
        column-gap: 12px;
        row-gap: 4px;
        align-items: baseline;
      }
      .tt-head {
        font-weight: 600;
        opacity: 0.95;
      }
      .tt-sub {
        opacity: 0.8;
        font-size: 11px;
      }
      .tt-label { opacity: 0.9; }
      .tt-val { font-weight: 700; text-align: right; overflow-wrap: anywhere; }
      .tt-title { font-weight: 500; margin-bottom: 4px; font-size: 13px; opacity: 0.9; }
      .tt-row { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 2px; }
      .tt-row .v { font-weight: 700; }
      .err { color: var(--error-color, #db4437); font-size: 14px; }
    `;
  }

  static getStubConfig() {
    return {
      name: "Min/Max/Avg",
      entity: "sensor.temperature",
      height: 320,
      decimals: 1,
      y_padding_ratio: 0.08,
      show_x_labels: true,
      show_y_labels: true,
      show_y_unit: true,
      thresholds: PRESETS.temperature,
      preset: "temperature",
      color_by: "max",
      bar_color_mode: "solid",
      listen_energy_date_selection: true,
      collection_key: undefined,
      default_ws_period: "day",
      shared_period_mode: false,
      debug: false,
    };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("entity is required");
    const previousConfig = this._config;
    const previousPeriod = resolvePeriod(this._selection.wsPeriod, this._periodMode);
    const nextConfig = { ...MinMaxAvgBarCard.getStubConfig(), ...config };
    nextConfig.thresholds = Array.isArray(config.thresholds) && config.thresholds.length
      ? config.thresholds
      : resolvePresetThresholds(nextConfig.preset);
    this._config = nextConfig;
    this.__activeThresholds = normalizeThresholds(nextConfig.thresholds, nextConfig.preset);

    const energySourceChanged = previousConfig && (
      Boolean(previousConfig.listen_energy_date_selection) !== Boolean(nextConfig.listen_energy_date_selection) ||
      (nextConfig.listen_energy_date_selection && previousConfig.collection_key !== nextConfig.collection_key)
    );
    if (energySourceChanged) {
      this._clearEnergySubscription();
      this._selection = { startIso: "", endIso: "", wsPeriod: "" };
      this._compareSelection = { startIso: "", endIso: "", wsPeriod: "" };
    }
    if (!this._selection.startIso || !this._selection.endIso) {
      const wsPeriod = validPeriod(nextConfig.default_ws_period);
      if (this._selection.wsPeriod !== wsPeriod) this._selection = { ...this._selection, wsPeriod };
    }

    const nextPeriod = resolvePeriod(this._selection.wsPeriod, this._periodMode);
    const useTrailing = nextConfig.use_trailing === true;
    const fetchInputsChanged = !previousConfig || energySourceChanged ||
      previousConfig.entity !== nextConfig.entity ||
      previousPeriod !== nextPeriod ||
      (previousConfig.use_trailing === true) !== useTrailing ||
      (useTrailing && resolveTrailingCount(previousConfig.trailing_periods, previousPeriod) !==
        resolveTrailingCount(nextConfig.trailing_periods, nextPeriod));
    if (fetchInputsChanged) {
      this._data = null;
      this._err = null;
    }
    if ((!previousConfig || energySourceChanged) && this.hass) this._subscribeToEnergy();
    if (nextConfig.shared_period_mode) this._setupSharedPeriodMode();
    else this._teardownSharedPeriodMode();
    if (fetchInputsChanged) this._fetchStatsIfNeeded();
  }

  getCardSize() { return 4; }
  _stateObj(entityId) { return entityId ? this.hass?.states?.[entityId] : null; }
  _unit(entityId) { return this._stateObj(entityId)?.attributes?.unit_of_measurement || ""; }

  shouldUpdate(changedProps) {
    if (this.__visibilityUpdate) {
      this.__visibilityUpdate = false;
      return true;
    }
    if (!this.__isVisible && this.hasUpdated) return false;
    if (changedProps.size !== 1 || !changedProps.has("hass")) return true;
    const previousHass = changedProps.get("hass");
    if (!previousHass) return true;
    if (!this._data && !this._loading) return true;
    const entity = this._config?.entity;
    const previousState = previousHass.states?.[entity];
    const nextState = this.hass?.states?.[entity];
    if (!previousState || !nextState) return previousState !== nextState;
    return (
      previousState.attributes?.unit_of_measurement !== nextState.attributes?.unit_of_measurement ||
      previousState.attributes?.friendly_name !== nextState.attributes?.friendly_name
    );
  }

  _setupResizeObserver() {
    if (this.__ro) return;
    this.updateComplete.then(() => {
      const el = this.renderRoot?.querySelector(".chart");
      if (!el || this.__ro || !this.isConnected) return;
      this.__ro = new ResizeObserver((entries) => {
        const r = entries?.[0]?.contentRect;
        if (!r) return;
        const w = Math.max(60, Math.round(r.width));
        const h = Math.max(240, Math.round(r.height));
        if (w !== this._size.w || h !== this._size.h) this._size = { w, h };
      });
      this.__ro.observe(el);
    });
  }

  connectedCallback() {
    super.connectedCallback();
    if (typeof IntersectionObserver !== "undefined" && !this.__intersectionObserver) {
      this.__intersectionObserver = new IntersectionObserver((entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible === this.__isVisible) return;
        this.__isVisible = isVisible;
        this.__visibilityUpdate = true;
        if (isVisible) {
          this._subscribeToEnergy();
          this._fetchStatsIfNeeded();
          this.requestUpdate();
          this._setupResizeObserver();
        } else {
          try { this.__ro?.disconnect(); } catch {}
          this.__ro = null;
          this._clearEnergySubscription();
          this._cancelStatsUpdate();
          this._hover = null;
          this.requestUpdate();
        }
      }, { rootMargin: "200px 0px" });
      this.__intersectionObserver.observe(this);
    }
    this._setupResizeObserver();
    if (this.hass) {
      this._subscribeToEnergy();
      if (!this._data && !this._loading) this._fetchStatsIfNeeded();
    }
    this._setupSharedPeriodMode();
  }

  disconnectedCallback() {
    try { this.__ro?.disconnect(); } catch {}
    this.__ro = null;
    try { this.__intersectionObserver?.disconnect(); } catch {}
    this.__intersectionObserver = null;
    if (typeof IntersectionObserver !== "undefined") this.__isVisible = null;
    this._clearEnergySubscription();
    this._cancelStatsUpdate();
    this.__pendingStats.clear();
    this._teardownSharedPeriodMode();
    super.disconnectedCallback();
  }

  _clearEnergySubscription() {
    const subscription = this._energySubscription;
    this._energySubscription = null;
    this._stopEnergyLookup();
    this._energyLookupExhausted = false;
    if (subscription) this._unsubscribeEnergy(subscription.unsubscribe);
  }

  _stopEnergyLookup() {
    if (this._energyLookupTimer === null) return;
    clearInterval(this._energyLookupTimer);
    this._energyLookupTimer = null;
  }

  async _unsubscribeEnergy(unsubscribe) {
    try {
      const callback = await unsubscribe;
      if (typeof callback === "function") await callback();
    } catch (e) { console.warn("[MMAB] Failed to unsubscribe Energy collection:", e); }
  }

  updated(changedProps) {
    super.updated(changedProps);
    this._syncChartDetails();
    if (changedProps.has("hass")) {
      this._subscribeToEnergy();
      if (!this._data && !this._loading) this._fetchStatsIfNeeded();
    }
  }

  _subscribeToEnergy() {
    if (!this.__isVisible || !this.hass || !this._config?.listen_energy_date_selection || this._energySubscription) return;

    const collection = getEnergyDataCollection(this.hass, this._config.collection_key);
    if (typeof collection?.subscribe !== "function") {
      if (this._energyLookupTimer === null && !this._energyLookupExhausted) {
        let tries = 0;
        this._energyLookupTimer = setInterval(() => {
          if (++tries >= 30) {
            this._stopEnergyLookup();
            this._energyLookupExhausted = true;
          }
          this._subscribeToEnergy();
        }, 1000);
      }
      return;
    }

    this._stopEnergyLookup();
    const subscription = {};
    this._energySubscription = subscription;
    try {
      if (this._config.debug) console.info("[MMAB] Subscribing to Energy Collection...");
      subscription.unsubscribe = collection.subscribe((data) => {
        if (this._energySubscription === subscription) this._handleEnergyChange(data);
      });
      if (this._energySubscription === subscription) {
        this._handleEnergyChange(collection);
      } else {
        this._unsubscribeEnergy(subscription.unsubscribe);
      }
    } catch (e) {
      if (this._energySubscription === subscription) this._clearEnergySubscription();
      console.warn("[MMAB] Failed to subscribe:", e);
    }
  }

  _handleEnergyChange(data) {
    if (!data) return;
    if (this._config.debug) console.info("[MMAB] Energy Collection changed:", data);
    const mainRange = extractMainRange(data);
    if (!mainRange) return;
    const inferredPeriod = inferWsPeriodFromRange(mainRange);

    const nextSel = { startIso: mainRange.startIso, endIso: mainRange.endIso, wsPeriod: inferredPeriod };
    const same = nextSel.startIso === (this._selection?.startIso || "") && nextSel.endIso === (this._selection?.endIso || "") && nextSel.wsPeriod === (this._selection?.wsPeriod || "");

    const compareRange = extractCompareRange(data);
    const nextCompare = compareRange
      ? { startIso: compareRange.startIso, endIso: compareRange.endIso, wsPeriod: inferredPeriod }
      : { startIso: "", endIso: "", wsPeriod: "" };
    const sameCompare =
      nextCompare.startIso === (this._compareSelection?.startIso || "") &&
      nextCompare.endIso === (this._compareSelection?.endIso || "") &&
      nextCompare.wsPeriod === (this._compareSelection?.wsPeriod || "");

    if (!same) this._selection = nextSel;
    if (!sameCompare) this._compareSelection = nextCompare;
    if (!same || !sameCompare) this._fetchStatsIfNeeded();
  }

  _setPeriodMode(mode) {
      if(this._periodMode === mode) return;
      this._periodMode = mode;
      this._broadcastSharedPeriodMode(mode);
      this._fetchStatsIfNeeded();
      this.requestUpdate();
  }

  _setColorBy(mode) {
    if (!["min", "average", "max"].includes(mode)) return;
    if ((this._config?.color_by || "max") === mode) return;
    const nextConfig = { ...(this._config || {}), color_by: mode };
    this._config = nextConfig;
    fireEvent(this, "config-changed", { config: nextConfig });
    this.requestUpdate();
  }

  _setupSharedPeriodMode() {
    if (!this._config?.shared_period_mode) return;
    if (this.__sharedPeriodHandler) return;
    const handler = (e) => {
      const nextMode = e?.detail?.mode;
      if (nextMode !== "day" && nextMode !== "month" && nextMode !== "week") return;
      if (this._periodMode === nextMode) return;
      this._periodMode = nextMode;
      this._fetchStatsIfNeeded();
      this.requestUpdate();
    };
    this.__sharedPeriodHandler = handler;
    window.addEventListener("mmab:period-mode", handler);
    try {
      const saved = localStorage.getItem("mmab_shared_period_mode");
      if (saved === "day" || saved === "month" || saved === "week") {
        if (this._periodMode !== saved) {
          this._periodMode = saved;
          this._fetchStatsIfNeeded();
          this.requestUpdate();
        }
      }
    } catch {}
  }

  _teardownSharedPeriodMode() {
    if (!this.__sharedPeriodHandler) return;
    window.removeEventListener("mmab:period-mode", this.__sharedPeriodHandler);
    this.__sharedPeriodHandler = null;
  }

  _broadcastSharedPeriodMode(mode) {
    if (!this._config?.shared_period_mode) return;
    try { localStorage.setItem("mmab_shared_period_mode", mode); } catch {}
    window.dispatchEvent(new CustomEvent("mmab:period-mode", { detail: { mode } }));
  }

  _generateTimeline(start, end, period, fetchedData) {
    const timeline = [];
    let current = new Date(start);
    const endDate = new Date(end);

    const points = [...fetchedData].sort((a,b) => a.start - b.start);
    let dataIdx = 0;

    let safety = 0;
    while (current < endDate && safety < 1000) {
        safety++;

        let nextBinStart;
        if (period === "hour") nextBinStart = addHours(current, 1);
        else if (period === "month") nextBinStart = addMonths(current, 1);
        else if (period === "week") nextBinStart = addDays(current, 7);
        else nextBinStart = addDays(current, 1);

        let foundPoint = null;
        while(dataIdx < points.length && points[dataIdx].start < current) {
             dataIdx++;
        }

        if (dataIdx < points.length) {
            const p = points[dataIdx];
            if (p.start < nextBinStart) {
                foundPoint = p;
                dataIdx++;
            }
        }

        if (foundPoint) {
            timeline.push({ ...foundPoint, start: new Date(current) });
        } else {
            timeline.push({
                start: new Date(current),
                min: null, max: null, mean: null,
                isEmpty: true
            });
        }

        current = nextBinStart;
    }
    return timeline;
  }

  async _fetchStatsForRange(entity, startIso, endIso, period, cfg) {
    if (cfg?.debug) console.info(`[MMAB] Fetching ${period} for ${startIso} -> ${endIso}`);
    const resp = await this.hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: startIso,
      end_time: endIso,
      statistic_ids: [entity],
      period: period,
      types: ["mean", "min", "max"],
    });
    const series = Array.isArray(resp?.[entity]) ? resp[entity] : [];
    const fetchedPoints = series
      .filter((p) => p?.start != null)
      .map((p) => {
        const min = finiteStatistic(p.min);
        const max = finiteStatistic(p.max);
        const mean = finiteStatistic(p.mean);
        return { start: new Date(p.start), min, max, mean, isEmpty: min === null && max === null && mean === null };
      })
      .filter((p) => Number.isFinite(p.start.getTime()));

    const genStart = new Date(startIso);
    return this._generateTimeline(genStart, endIso, period, fetchedPoints);
  }

  _cancelStatsUpdate() {
    this.__statsRequest = null;
    this._loading = false;
  }

  _loadStats(key, entity, startIso, endIso, period, cfg) {
    let pending = this.__pendingStats.get(key);
    if (!pending) {
      pending = this._fetchStatsForRange(entity, startIso, endIso, period, cfg).finally(() => {
        if (this.__pendingStats.get(key) === pending) this.__pendingStats.delete(key);
      });
      this.__pendingStats.set(key, pending);
    }
    return pending;
  }

  async _fetchStatsIfNeeded() {
    if (!this.__isVisible) return;
    const cfg = this._config || {};
    const entity = cfg.entity;
    if (!this.hass || !entity) return;

    const fetchPeriod = resolvePeriod(this._selection?.wsPeriod || cfg.default_ws_period, this._periodMode);
    let startIso = String(this._selection?.startIso || "");
    let endIso = String(this._selection?.endIso || "");
    let trailingRefreshWindow = null;

    // Trailing mode: show last N periods ending at now
    const useTrailing = cfg.use_trailing === true;

    if (useTrailing || !startIso || !endIso) {
      const now = new Date();
      let startDt;

      if (useTrailing) {
        const trailingCount = resolveTrailingCount(cfg.trailing_periods, fetchPeriod);
        // Anchor the complete periods first, then include the current partial period.
        startDt = trailingStart(now, fetchPeriod, trailingCount);
        if (!Number.isFinite(startDt.getTime())) {
          startDt = trailingStart(now, fetchPeriod, resolveTrailingCount(undefined, fetchPeriod));
        }

        // Coalesce nearby calls without rounding the actual Recorder query.
        trailingRefreshWindow = Math.floor(now.getTime() / 60_000);
        startIso = startDt.toISOString();
        endIso = now.toISOString();
      } else {
        // Original calendar-based behavior
        startDt = new Date(now.getFullYear(), now.getMonth(), 1);
        startIso = startDt.toISOString();
        endIso = new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString();
      }
    }

    const mainKey = JSON.stringify([entity, fetchPeriod, startIso, trailingRefreshWindow ?? endIso]);
    let compareRange =
      this._compareSelection?.startIso && this._compareSelection?.endIso
        ? { startIso: this._compareSelection.startIso, endIso: this._compareSelection.endIso }
        : null;
    if (compareRange && compareRange.startIso === startIso && compareRange.endIso === endIso) compareRange = null;
    const compareKey = compareRange
      ? JSON.stringify([entity, fetchPeriod, compareRange.startIso, compareRange.endIso])
      : "";
    const requestKey = JSON.stringify([mainKey, compareKey]);
    if (this.__statsRequest?.key === requestKey) return;

    const shouldFetchMain = this.__lastFetchKey !== mainKey || !Array.isArray(this._data);
    if (this.__lastCompareFetchKey !== compareKey) {
      this._compareData = null;
      this.__lastCompareFetchKey = "";
    }
    const shouldFetchCompare = compareKey !== "" && !Array.isArray(this._compareData);
    if (!shouldFetchMain && !shouldFetchCompare) {
      this._cancelStatsUpdate();
      this._err = null;
      return;
    }
    const request = { key: requestKey };
    this.__statsRequest = request;

    this._loading = true;
    this._err = null;

    const mainPromise = shouldFetchMain
      ? this._loadStats(mainKey, entity, startIso, endIso, fetchPeriod, cfg)
          .then((data) => {
            if (this.__statsRequest !== request) return;
            this._data = data;
            this.__lastFetchKey = mainKey;
          })
          .catch((error) => {
            if (this.__statsRequest !== request) return;
            this._err = String(error?.message || error);
            console.warn("[MMAB] fetch error", error);
          })
      : null;
    const comparePromise = shouldFetchCompare
      ? this._loadStats(compareKey, entity, compareRange.startIso, compareRange.endIso, fetchPeriod, cfg)
          .then((data) => {
            if (this.__statsRequest !== request) return;
            this._compareData = data;
            this.__lastCompareFetchKey = compareKey;
          })
          .catch((error) => {
            if (this.__statsRequest !== request) return;
            console.warn("[MMAB] compare fetch error", error);
          })
      : null;
    await Promise.all([mainPromise, comparePromise]);
    if (this.__statsRequest === request) this._cancelStatsUpdate();
  }

  _computePlotGeometry(W, H) {
    const mL = 40;
    const mR = 10;
    const mT = 10;
    const mB = 30;
    const x0 = mL, y0 = mT;
    const plotW = Math.max(10, W - mL - mR);
    const plotH = Math.max(10, H - mT - mB);
    const n = Math.max(1, (this._data || []).length);
    const barStep = plotW / n;

    let barRatio = 0.65;
    if (n > 40) barRatio = 0.8;

    const barW = Math.max(1, barStep * barRatio);
    const barXPad = (barStep - barW) / 2;
    return { x0, y0, plotW, plotH, n, barStep, barW, barXPad };
  }

  _chartStatistics(data, compareData) {
    const previous = this.__chartStatistics;
    if (previous?.data === data && previous.compareData === compareData) return previous;
    let min = Infinity;
    let max = -Infinity;
    for (const series of [data, compareData]) {
      for (const point of series) {
        if (point.isEmpty) continue;
        for (const value of [point.min, point.max, point.mean]) {
          if (Number.isFinite(value)) {
            min = Math.min(min, value);
            max = Math.max(max, value);
          }
        }
      }
    }
    const hasValid = Number.isFinite(min);
    this.__chartStatistics = {
      data,
      compareData,
      min: hasValid ? min : 0,
      max: hasValid ? max : 1,
      hasValid,
      hasCompare: compareData.some((point) => !point.isEmpty),
    };
    return this.__chartStatistics;
  }

  _chartHover() {
    return this._hover?.timeline === this._data ? this._hover : null;
  }

  _setChartHover(idx, px, py, input) {
    const hover = this._chartHover();
    if (hover?.idx === idx && hover.input === input) {
      hover.px = px;
      hover.py = py;
      this._positionChartTooltip(hover);
      return;
    }
    this._hover = { idx, px, py, input, timeline: this._data };
  }

  _positionChartTooltip(hover) {
    const bounds = this.__tooltipBounds;
    if (!bounds) return;
    const { element, chartWidth, chartHeight, width, height } = bounds;
    const halfWidth = Math.min(width, chartWidth) / 2;
    const below = hover.py < height * 1.15 && hover.py + height + 8 <= chartHeight;
    element.style.left = `${clamp(hover.px, halfWidth, chartWidth - halfWidth)}px`;
    element.style.top = `${below ? hover.py : Math.max(hover.py, height * 1.15)}px`;
    element.classList.toggle("below", below);
  }

  _syncChartDetails() {
    const hover = this._chartHover();
    const active = hover ? this.renderRoot.querySelector(`.bar[data-bin="${hover.idx}"]`) : null;
    if (active !== this.__activeBar) {
      this.__activeBar?.classList.remove("active");
      active?.classList.add("active");
      this.__activeBar = active;
    }
    const element = hover ? this.renderRoot.querySelector(".tooltip") : null;
    this.__tooltipBounds = element ? {
      element,
      chartWidth: element.parentElement.clientWidth,
      chartHeight: element.parentElement.clientHeight,
      width: element.offsetWidth,
      height: element.offsetHeight,
    } : null;
    if (hover) this._positionChartTooltip(hover);
  }

  _onChartPointer(ev) {
    const touch = ev.pointerType === "touch";
    if (touch !== (ev.type === "pointerup") || !this._data?.length) return;
    const chart = ev.currentTarget;
    const rect = chart.getBoundingClientRect();
    const { width, height } = chart.querySelector("svg").viewBox.baseVal;
    const scale = Math.min(rect.width / width, rect.height / height);
    if (!scale) return;
    const px = ev.clientX - rect.left;
    const py = ev.clientY - rect.top;
    const x = (px - (rect.width - width * scale) / 2) / scale;
    const y = (py - (rect.height - height * scale) / 2) / scale;
    const { x0, y0, plotW, plotH, n, barStep } = this._computePlotGeometry(width, height);
    if (x < x0 || x > x0 + plotW || y < y0 || y > y0 + plotH) {
      if (touch || this._chartHover()?.input === "pointer") this._hover = null;
      return;
    }
    const idx = clamp(Math.floor((x - x0) / barStep), 0, n - 1);
    if (touch && this._chartHover()?.idx === idx && this._hover.input === "touch") {
      this._hover = null;
      return;
    }
    this._setChartHover(idx, px, py, touch ? "touch" : "pointer");
  }

  _selectChartBin(chart, idx) {
    const svgElement = chart.querySelector("svg");
    const { width, height } = svgElement.viewBox.baseVal;
    const { x0, y0, barStep } = this._computePlotGeometry(width, height);
    const rect = svgElement.getBoundingClientRect();
    const scale = Math.min(rect.width / width, rect.height / height);
    const x = (rect.width - width * scale) / 2 + (x0 + (idx + 0.5) * barStep) * scale;
    const y = (rect.height - height * scale) / 2 + y0 * scale;
    this._setChartHover(idx, x, y, "keyboard");
  }

  _onChartFocus(ev) {
    if (this._data?.length && ev.currentTarget.matches(":focus-visible")) {
      this._selectChartBin(ev.currentTarget, 0);
    }
  }

  _onChartKey(ev) {
    const length = this._data?.length;
    if (!length) return;
    const current = this._chartHover()?.idx;
    let idx;
    switch (ev.key) {
      case "ArrowLeft": idx = (current ?? 1) - 1; break;
      case "ArrowRight": idx = (current ?? -1) + 1; break;
      case "Home": idx = 0; break;
      case "End": idx = length - 1; break;
      case "Escape":
        if (this._chartHover()) {
          ev.preventDefault();
          ev.stopPropagation();
          this._hover = null;
        }
        return;
      default: return;
    }
    ev.preventDefault();
    this._selectChartBin(ev.currentTarget, clamp(idx, 0, length - 1));
  }

  render() {
    const cfg = this._config || {};
    const lang = String(cfg.language || "cs").toLowerCase() === "en" ? "en" : "cs";
    const dateFmt = String(cfg.date_format || "eu").toLowerCase();
    const i18n = STRINGS[lang] || STRINGS.cs;
    if (!cfg.entity) return html`<ha-card><div class="wrap"><div class="err">${i18n.missing}</div></div></ha-card>`;
    const configuredHeight = Number(cfg.height);
    const height = Number.isFinite(configuredHeight) && configuredHeight > 0 ? configuredHeight : 320;
    if (!this.__isVisible) {
      return html`<ha-card aria-hidden="true"><div style="height:${height + 68}px"></div></ha-card>`;
    }
    const st = this._stateObj(cfg.entity);
    const unit = this._unit(cfg.entity);
    const title = cfg.name || (st?.attributes?.friendly_name ?? cfg.entity);
    const decimals = Number.isFinite(Number(cfg.decimals)) ? clamp(Math.trunc(Number(cfg.decimals)), 0, 100) : 1;

    const data = Array.isArray(this._data) ? this._data : EMPTY_POINTS;
    const compareData = Array.isArray(this._compareData) ? this._compareData : EMPTY_POINTS;
    const { min, max, hasValid, hasCompare } = this._chartStatistics(data, compareData);

    const basePeriod = validPeriod(this._selection?.wsPeriod || cfg.default_ws_period);
    const displayPeriod = resolvePeriod(basePeriod, this._periodMode);

    const showToggle = basePeriod === "day" || basePeriod === "month";
    const primaryToggleMode = basePeriod === "day" ? "day" : "month";
    const primaryToggleLabel = basePeriod === "day" ? i18n.days : i18n.months;

    const padRatio = Number(cfg.y_padding_ratio ?? 0.08);
    const span = (max - min) || 1;
    const vMin = min - span * padRatio;
    const vMax = max + span * padRatio;

    const W = Math.max(60, this._size?.w || 900);
    const H = Math.max(240, this._size?.h || 320);
    const plot = this._computePlotGeometry(W, H);
    const { x0, y0, plotW, plotH, n, barStep, barW, barXPad } = plot;
    const slotGap = hasCompare ? Math.max(1, Math.round(barW * 0.08)) : 0;
    const slotBarW = hasCompare ? Math.max(1, Math.floor((barW - slotGap) / 2)) : barW;
    const barXMain = (i) => x0 + i * barStep + barXPad + (hasCompare ? slotBarW + slotGap : 0);
    const barXCompare = (i) => x0 + i * barStep + barXPad;

    const tickCount = clamp(Math.round(plotH / 50) + 1, 4, 8);
    const ticksInfo = niceTicks(vMin, vMax, tickCount);
    const yFor = (v) => y0 + (ticksInfo.max - v) * (plotH / (ticksInfo.max - ticksInfo.min));
    const stepDecimals = (() => {
      const s = ticksInfo.step;
      if (!isFinite(s)) return decimals;
      if (Math.abs(s - Math.round(s)) < 1e-9) return 0;
      if (s >= 0.5) return 1;
      return Math.min(3, decimals);
    })();

    const wantXLabels = cfg.show_x_labels !== false;
    const wantYLabels = cfg.show_y_labels !== false;
    const showYUnit = cfg.show_y_unit !== false;

    const regularLabelStep = (() => {
      if (displayPeriod === "hour") return 4;
      if (displayPeriod === "day") return 4;
      if (displayPeriod === "month") return 1;
      if (displayPeriod === "week") {
          if (n > 20) return 4;
          return 1;
      }
      return 4;
    })();
    const labelWidth = displayPeriod === "month" ? 85 : 38;
    const xLabelEvery = W < 500 ? Math.max(regularLabelStep, Math.ceil(labelWidth / barStep)) : regularLabelStep;

    const hover = this._chartHover();
    const hoverPoint = (hover && data[hover.idx]) ? data[hover.idx] : null;
    const comparePoint = (hover && compareData[hover.idx]) ? compareData[hover.idx] : null;
    const isHoverValid = hoverPoint && !hoverPoint.isEmpty;
    const isCompareValid = comparePoint && !comparePoint.isEmpty;
    const binEnd = isHoverValid ? estimateBinEnd(data, hover.idx, displayPeriod) : null;
    const compareBinEnd = isCompareValid ? estimateBinEnd(compareData, hover.idx, displayPeriod) : null;
    const mainHeader = isHoverValid ? formatHoverHeader(hoverPoint.start, binEnd, displayPeriod, dateFmt, lang) : { top: "", bottom: "" };
    const compareHeader = isCompareValid ? formatHoverHeader(comparePoint.start, compareBinEnd, displayPeriod, dateFmt, lang) : { top: "", bottom: "" };
    const fmtVal = (v) => Number.isFinite(v) ? `${v.toFixed(decimals)}${unit ? ` ${unit}` : ""}` : "–";
    const describePoint = (label, point, header) => point && !point.isEmpty
      ? `${label}: ${header.top} ${header.bottom}. ${i18n.max}: ${fmtVal(point.max)}. ${i18n.avg}: ${fmtVal(point.mean)}. ${i18n.min}: ${fmtVal(point.min)}.`
      : `${label}: ${i18n.missing_bin}.`;
    const description = hover?.input === "keyboard"
      ? [
          describePoint(i18n.current, hoverPoint, mainHeader),
          hasCompare ? describePoint(i18n.comparison, comparePoint, compareHeader) : "",
        ].join(" ")
      : "";
    const chartStatus = this._loading ? i18n.loading : (!hasValid && !this._err ? i18n.empty : "");

    // Pass explicit thresholds and color_by setting
    const activeThresholds = this.__activeThresholds;
    const colorBy = ["max", "average", "min"].includes(cfg.color_by) ? cfg.color_by : "max";
    const useGradientFill = cfg.bar_color_mode === "gradient";
    const chartGradientStops = useGradientFill
      ? gradientStopsForRange(ticksInfo.min, ticksInfo.max, activeThresholds)
      : [];
    const gradientFill = chartGradientStops.length ? "url(#mmab-chart-gradient)" : null;

    return html`
      <ha-card>
        <div class="wrap" style="--mmab-height:${height}px;">
          <div class="head">
            <div class="title" title="${title}">${title}</div>

            <div class="head-actions">
              <div class="toggles" role="group" aria-label=${i18n.color_by}>
                <button type="button" class="toggle-btn ${colorBy === 'min' ? 'active' : ''}"
                        aria-pressed=${colorBy === "min"} @click=${() => this._setColorBy('min')}>${i18n.min}</button>
                <button type="button" class="toggle-btn ${colorBy === 'average' ? 'active' : ''}"
                        aria-pressed=${colorBy === "average"} @click=${() => this._setColorBy('average')}>${i18n.avg}</button>
                <button type="button" class="toggle-btn ${colorBy === 'max' ? 'active' : ''}"
                        aria-pressed=${colorBy === "max"} @click=${() => this._setColorBy('max')}>${i18n.max}</button>
              </div>
              ${showToggle ? html`
                <div class="toggles" role="group" aria-label=${i18n.default_ws_period}>
                  <button type="button" class="toggle-btn ${displayPeriod === primaryToggleMode ? 'active' : ''}"
                          aria-pressed=${displayPeriod === primaryToggleMode} @click=${() => this._setPeriodMode(primaryToggleMode)}>${primaryToggleLabel}</button>
                  <button type="button" class="toggle-btn ${displayPeriod === 'week' ? 'active' : ''}"
                          aria-pressed=${displayPeriod === "week"} @click=${() => this._setPeriodMode('week')}>${i18n.weeks}</button>
                </div>
              ` : nothing}
            </div>
          </div>

          ${this._err ? html`<div class="err" role="status">${i18n.fetch_error}</div>` : nothing}

          <div class="chart"
               role="group"
               aria-label=${`${i18n.chart}: ${title}`}
               aria-describedby=${hasValid ? "chart-help" : nothing}
               tabindex=${hasValid ? "0" : nothing}
               @pointermove=${this._onChartPointer}
               @pointerup=${this._onChartPointer}
               @pointerleave=${() => { if (this._chartHover()?.input === "pointer") this._hover = null; }}
               @focus=${this._onChartFocus}
               @blur=${() => { if (this._chartHover()?.input === "keyboard") this._hover = null; }}
               @keydown=${this._onChartKey}>
            <svg viewBox="0 0 ${W} ${H}" aria-hidden="true">
              ${guard([data, compareData, W, H, cfg, activeThresholds, displayPeriod, unit], () => svg`
              ${gradientFill ? svg`
                <defs>
                  <linearGradient id="mmab-chart-gradient" gradientUnits="userSpaceOnUse"
                                  x1="0" y1="${yFor(ticksInfo.min)}" x2="0" y2="${yFor(ticksInfo.max)}">
                    ${chartGradientStops.map((s) => svg`<stop offset="${s.offset}%" style=${styleMap({ color: s.color })} stop-color="currentColor"></stop>`)}
                  </linearGradient>
                </defs>
              ` : nothing}
              ${showYUnit && unit ? svg`<text class="yUnit" x="${x0 - 5}" y="${y0 - 6}" text-anchor="end">${unit}</text>` : nothing}

              ${ticksInfo.ticks.map((t, idx) => {
                const y = yFor(t);
                const strong = (idx === 0 || idx === ticksInfo.ticks.length - 1);
                return svg`
                  <line class="${strong ? "gridHStrong" : "gridH"}" x1="${x0}" y1="${y}" x2="${x0 + plotW}" y2="${y}"></line>
                  ${wantYLabels ? svg`<text class="tickText" x="${x0 - 8}" y="${y + 4}" text-anchor="end">${Number(t).toFixed(stepDecimals)}</text>` : nothing}
                `;
              })}
              ${(() => {
                const lines = [];
                for (let i = 0; i <= n; i++) {
                   if (i % xLabelEvery === 0) {
                     const x = x0 + i * barStep + barStep/2;
                     lines.push(svg`<line class="gridV" x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + plotH}"></line>`);
                   }
                }
                return lines;
              })()}

              ${hasCompare ? data.map((p, i) => {
                const cp = compareData[i];
                if (!cp || cp.isEmpty) return nothing;
                const minV = Number.isFinite(cp.min) ? cp.min : null;
                const maxV = Number.isFinite(cp.max) ? cp.max : null;
                const avgV = Number.isFinite(cp.mean) ? cp.mean : null;
                if (minV == null || maxV == null) return nothing;

                const bx = barXCompare(i);
                const colorValue = colorBy === "min" ? minV : (colorBy === "average" ? (avgV ?? maxV) : maxV);
                const color = colorForValue(colorValue, activeThresholds);
                const yTop = yFor(maxV);
                const yBot = yFor(minV);
                const h = Math.max(2, yBot - yTop);
                const rx = Number(cfg.bar_radius ?? 4);
                const avgY = (avgV == null) ? null : yFor(avgV);
                const fill = gradientFill || "currentColor";

                return svg`
                  <rect class="compareBar" x="${bx}" y="${yTop}" width="${slotBarW}" height="${h}"
                        style=${styleMap({ color })} fill="${fill}" stroke="currentColor" rx="${rx}" ry="${rx}"></rect>
                  ${avgY == null ? nothing : svg`
                    <line class="avgLineCompare" x1="${bx + 2}" y1="${avgY}" x2="${bx + slotBarW - 2}" y2="${avgY}"></line>
                  `}
                `;
              }) : nothing}

              ${data.map((p, i) => {
                if (p.isEmpty) return nothing;
                const minV = Number.isFinite(p.min) ? p.min : null;
                const maxV = Number.isFinite(p.max) ? p.max : null;
                const avgV = Number.isFinite(p.mean) ? p.mean : null;
                if (minV == null || maxV == null) return nothing;

                const bx = barXMain(i);
                // Determine which value to use for color based on config
                const colorValue = colorBy === "min" ? minV : (colorBy === "average" ? (avgV ?? maxV) : maxV);
                const color = colorForValue(colorValue, activeThresholds);
                const yTop = yFor(maxV);
                const yBot = yFor(minV);
                const h = Math.max(2, yBot - yTop);
                const rx = Number(cfg.bar_radius ?? 4);
                const avgY = (avgV == null) ? null : yFor(avgV);
                const fill = gradientFill || "currentColor";

                return svg`
                  <rect class="bar" data-bin=${i} x="${bx}" y="${yTop}" width="${slotBarW}" height="${h}"
                        style=${styleMap({ color })} fill="${fill}" stroke="currentColor" rx="${rx}" ry="${rx}"></rect>
                  ${avgY == null ? nothing : svg`
                    <line class="avgLine" x1="${bx + 2}" y1="${avgY}" x2="${bx + slotBarW - 2}" y2="${avgY}"></line>
                  `}
                `;
              })}

              ${wantXLabels ? data.map((p, i) => {
                if (i % xLabelEvery !== 0) return nothing;
                const bxCenter = x0 + i * barStep + barStep / 2;
                return svg`<text class="xText" x="${bxCenter}" y="${y0 + plotH + 16}" text-anchor="middle">${formatXLabel(p.start, displayPeriod, i, lang, dateFmt)}</text>`;
              }) : nothing}
              `)}

              ${hover ? (() => {
                 const hx = x0 + hover.idx * barStep + barStep / 2;
                 return svg`<line class="hoverLine" x1="${hx}" y1="${y0}" x2="${hx}" y2="${y0 + plotH}"></line>`;
              })() : nothing}

              <rect class="overlay" x="${x0}" y="${y0}" width="${plotW}" height="${plotH}"></rect>
            </svg>
            <span id="chart-help" class="sr-only">${i18n.chart_help}</span>
            <span class="sr-only" aria-live="polite">${description}</span>
            <div class=${chartStatus ? "chart-status" : "sr-only"} role="status">${chartStatus}</div>

            ${(isHoverValid || (hasCompare && isCompareValid)) ? html`
              <div class="tooltip" aria-hidden="true">
                ${hasCompare && isCompareValid ? html`
                  <div class="tt-grid">
                    <div></div>
                    <div class="tt-head">${mainHeader.top || ""}</div>
                    <div class="tt-head">${compareHeader.top || ""}</div>
                    ${mainHeader.bottom || compareHeader.bottom ? html`
                      <div></div>
                      <div class="tt-sub">${mainHeader.bottom || ""}</div>
                      <div class="tt-sub">${compareHeader.bottom || ""}</div>
                    ` : nothing}
                    <div class="tt-label">${i18n.max}</div>
                    <div class="tt-val">${fmtVal(hoverPoint?.max)}</div>
                    <div class="tt-val">${fmtVal(comparePoint?.max)}</div>
                    <div class="tt-label">${i18n.avg}</div>
                    <div class="tt-val">${fmtVal(hoverPoint?.mean)}</div>
                    <div class="tt-val">${fmtVal(comparePoint?.mean)}</div>
                    <div class="tt-label">${i18n.min}</div>
                    <div class="tt-val">${fmtVal(hoverPoint?.min)}</div>
                    <div class="tt-val">${fmtVal(comparePoint?.min)}</div>
                  </div>
                ` : html`
                  <div class="tt-title">${mainHeader.top || ""}</div>
                  ${mainHeader.bottom ? html`<div class="tt-row"><span class="k">${mainHeader.bottom}</span></div>` : nothing}
                  <div class="tt-row"><span class="k">${i18n.max}</span><span class="v">${fmtVal(hoverPoint.max)}</span></div>
                  <div class="tt-row"><span class="k">${i18n.avg}</span><span class="v">${fmtVal(hoverPoint.mean)}</span></div>
                  <div class="tt-row"><span class="k">${i18n.min}</span><span class="v">${fmtVal(hoverPoint.min)}</span></div>
                `}
              </div>
            ` : nothing}
          </div>
        </div>
      </ha-card>
    `;
  }
  static getConfigElement() { return document.createElement("minmax-avg-bar-card-editor"); }
}
function cssColorToHex(color, scope) {
  if (/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i.test(color)) return color.slice(0, 7);
  if (/^#[0-9a-f]{3,4}$/i.test(color)) {
    return `#${[...color.slice(1, 4)].map((digit) => digit + digit).join("")}`;
  }
  const rgb = color.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,[^)]+)?\s*\)$/i);
  if (rgb && rgb.slice(1).every((part) => Number(part) <= 255)) {
    return `#${rgb.slice(1).map((part) => Number(part).toString(16).padStart(2, "0")).join("")}`;
  }
  if (!color || !scope) return "";
  const probe = document.createElement("span");
  probe.hidden = true;
  probe.style.color = color;
  scope.appendChild(probe);
  try {
    const match = getComputedStyle(probe).color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    return match ? `#${match.slice(1).map((part) => Number(part).toString(16).padStart(2, "0")).join("")}` : "";
  } finally {
    probe.remove();
  }
}

class MinMaxAvgBarCardEditor extends LitElement {
  static get properties() { return { hass: {}, _config: {} }; }
  setConfig(config) {
    this._config = { ...config };
    if (!Array.isArray(this._config.thresholds)) this._config.thresholds = resolvePresetThresholds(this._config.preset);
    if (this._config.listen_energy_date_selection === undefined) this._config.listen_energy_date_selection = true;
  }

  get _labels() {
    return String(this._config?.language || "").toLowerCase() === "en" ? STRINGS.en : STRINGS.cs;
  }

  _computeLabel = (schema) => this._labels[schema.name] || schema.name;

  _valueChanged(ev) {
    ev.stopPropagation();
    let newConfig = ev.detail?.value;
    if (!newConfig || typeof newConfig !== "object") return;

    const oldPreset = this._config?.preset;
    const newPreset = newConfig.preset;

    if (newPreset && newPreset !== oldPreset) {
      const template = resolvePresetThresholds(newPreset);
      newConfig = { ...newConfig, thresholds: template.map((threshold) => ({ ...threshold })) };
    }

    this._config = newConfig;
    fireEvent(this, "config-changed", { config: newConfig });
  }

  _setThresholds(arr) {
    const cleaned = arr
      .map((threshold) => ({ lt: Number(threshold?.lt), color: String(threshold?.color ?? "") }))
      .filter((threshold) => Number.isFinite(threshold.lt) && threshold.color)
      .sort((a, b) => a.lt - b.lt);
    const config = { ...this._config, thresholds: cleaned.length ? cleaned : resolvePresetThresholds(this._config?.preset) };
    this._config = config;
    fireEvent(this, "config-changed", { config });
  }
  _updateThreshold(idx, patch) { const arr = (this._config.thresholds || []).map(t => ({...t})); arr[idx] = { ...(arr[idx] || {}), ...(patch || {}) }; this._setThresholds(arr); }
  _addThreshold() { const arr = (this._config.thresholds || []).map(t => ({...t})); arr.push({ lt: (Number(arr[arr.length - 1]?.lt) || 0) + 10, color: "#ffffff" }); this._setThresholds(arr); }
  _removeThreshold(idx) { const arr = (this._config.thresholds || []).map(t => ({...t})); arr.splice(idx, 1); this._setThresholds(arr); }

  static get styles() {
    return css`
      :host { display: block; padding: 8px 0; container-type: inline-size; }
      .section { margin-top: 10px; border-top: 1px solid var(--divider-color, rgba(255,255,255,0.08)); padding-top: 10px; }
      .th-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
      .th-title { font-weight: 600; }
      .rows { display: flex; flex-direction: column; gap: 10px; }
      .row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto; gap: 10px; align-items: center; }
      .row ha-textfield { min-width: 0; width: 100%; }
      .colorwrap { display: flex; align-items: center; gap: 10px; min-width: 0; }
      .colorbox { flex: 0 0 28px; height: 28px; border-radius: 8px; border: 1px solid var(--divider-color, rgba(255,255,255,0.16)); }
      input[type="color"] { flex: 0 0 46px; height: 34px; padding: 0; border: none; background: transparent; }
      @container (max-width: 430px) {
        .row { grid-template-columns: minmax(0, 1fr) auto; }
        .colorwrap { grid-column: 1; grid-row: 2; }
        .row > ha-icon-button { grid-column: 2; grid-row: 1; }
      }
    `;
  }

  get _schema() {
      const i18n = this._labels;
      if (this.__schemaLabels === i18n) return this.__schema;
      const options = (...values) => values.map((value) => ({ value, label: i18n[value] }));
      this.__schemaLabels = i18n;
      this.__schema = [
          { name: "name", selector: { text: {} } },
          { name: "entity", selector: { entity: { domain: "sensor" } } },
          { name: "height", selector: { number: { min: 240, max: 600, step: 10, mode: "box" } } },
          { name: "preset", selector: { select: { mode: "dropdown", options: options("temperature", "temperature_f", "beaufort") } } },
          { name: "color_by", selector: { select: { mode: "dropdown", options: ["max", "average", "min"].map((value) => ({ value, label: i18n[`color_by_${value}`] })) } } },
          { name: "bar_color_mode", selector: { select: { mode: "dropdown", options: [{ value: "solid", label: i18n.color_mode_solid }, { value: "gradient", label: i18n.color_mode_gradient }] } } },
          { name: "decimals", selector: { number: { min: 0, max: 3, step: 1, mode: "box" } } },
          { name: "y_padding_ratio", selector: { number: { min: 0.00, max: 0.25, step: 0.01, mode: "box" } } },
          { name: "date_format", selector: { select: { mode: "dropdown", options: options("eu", "intl") } } },
          { name: "show_x_labels", selector: { boolean: {} } },
          { name: "show_y_labels", selector: { boolean: {} } },
          { name: "show_y_unit", selector: { boolean: {} } },
          { name: "listen_energy_date_selection", selector: { boolean: {} } },
          { name: "collection_key", selector: { text: {} } },
          { name: "shared_period_mode", selector: { boolean: {} } },
          { name: "default_ws_period", selector: { select: { mode: "dropdown", options: options("hour", "day", "week", "month") } } },
          { name: "use_trailing", selector: { boolean: {} } },
          { name: "trailing_periods", selector: { number: { min: 1, max: 365, step: 1, mode: "box" } } },
          { name: "debug", selector: { boolean: {} } }
      ];
      return this.__schema;
  }

  render() {
      if (!this.hass || !this._config) return nothing;
      const i18n = this._labels;
      const thresholds = this._config.thresholds || resolvePresetThresholds(this._config.preset);
      const hasHaColorPicker = !!customElements.get("ha-color-picker");
      const colorBy = this._config.color_by || "max";
      const colorByLabel = colorBy === "min" ? i18n.color_by_min : (colorBy === "average" ? i18n.color_by_average : i18n.color_by_max);

      return html`
        <ha-form .hass=${this.hass} .data=${this._config} .schema=${this._schema} .computeLabel=${this._computeLabel} @value-changed=${this._valueChanged}></ha-form>
        <div class="section">
            <div class="th-head"><div class="th-title">${i18n.thresholds} (${i18n.thresholds_by} ${colorByLabel})</div><mwc-button @click=${() => this._addThreshold()}>${i18n.add}</mwc-button></div>
            <div class="rows">
                ${thresholds.map((t, idx) => {
                    const col = String(t?.color ?? "");
                    const supportedColor = validatedColor(col);
                    const hexLike = cssColorToHex(supportedColor, this.renderRoot) || "#3f51b5";
                    const pickerLabel = `${i18n.choose_color}: ${t?.lt ?? ""}`;
                    const removeLabel = `${i18n.remove}: ${t?.lt ?? ""}`;
                    return html`
                        <div class="row">
                            <ha-textfield label="${i18n.lt}" type="number" .value=${String(t?.lt ?? "")} @change=${(e) => this._updateThreshold(idx, { lt: Number(e.target.value) })}></ha-textfield>
                            <div class="colorwrap">
                                <div class="colorbox" aria-hidden="true" style=${styleMap({ backgroundColor: supportedColor })}></div>
                                ${hasHaColorPicker
                                    ? html`<ha-color-picker label=${pickerLabel} aria-label=${pickerLabel} .value=${hexLike} @value-changed=${(e) => this._updateThreshold(idx, { color: e.detail?.value || hexLike })}></ha-color-picker>`
                                    : html`<input type="color" aria-label=${pickerLabel} .value=${hexLike} @input=${(e) => this._updateThreshold(idx, { color: e.target.value })} />`}
                                <ha-textfield label="${i18n.color}" .value=${col} @change=${(e) => this._updateThreshold(idx, { color: e.target.value })}></ha-textfield>
                            </div>
                            <ha-icon-button icon="mdi:delete" label=${removeLabel} aria-label=${removeLabel} @click=${() => this._removeThreshold(idx)}></ha-icon-button>
                        </div>`;
                })}
            </div>
        </div>`;
  }
}
customElements.define("minmax-avg-bar-card-editor", MinMaxAvgBarCardEditor);
const fireEvent = (node, type, detail = {}, options = {}) => { const event = new Event(type, { bubbles: options?.bubbles ?? true, cancelable: options?.cancelable ?? false, composed: options?.composed ?? true }); event.detail = detail; node.dispatchEvent(event); return event; };
window.customCards = window.customCards || [];
window.customCards.push({ type: "minmax-avg-bar-card", name: "Min/Max/Avg Bar Card (Energy-style)", preview: true, description: "Matches HA Energy Dashboard look." });
if (!customElements.get("minmax-avg-bar-card")) { customElements.define("minmax-avg-bar-card", MinMaxAvgBarCard); }
