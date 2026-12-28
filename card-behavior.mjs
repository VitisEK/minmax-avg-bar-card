/* SPDX-License-Identifier: GPL-3.0-only */

const FAHRENHEIT_BOUNDARIES = [5, 32, 68, 77, 86, 999];
const DEFAULT_ROLLING_COUNTS = { hour: 24, day: 7, week: 4, month: 12 };
const SHORT_ENGLISH_MONTH = new Intl.DateTimeFormat("en-US", { month: "short" });

export function fahrenheitThresholds(palette) {
  return FAHRENHEIT_BOUNDARIES.map((lt, index) => ({ lt, color: palette[index] }));
}

export function colorMode(mode) {
  return mode === "min" || mode === "average" ? mode : "max";
}

export function metricKey(mode) {
  const normalizedMode = colorMode(mode);
  return normalizedMode === "average" ? "mean" : normalizedMode;
}

export function readingForColor(point, mode) {
  const key = metricKey(mode);
  const reading = point?.[key];
  if (Number.isFinite(reading)) return reading;
  if (key === "mean" && Number.isFinite(point?.max)) return point.max;
  return undefined;
}

export function rollingCount(configured, period) {
  const value = typeof configured === "object" ? configured?.[period] : configured;
  const count = typeof value === "string" ? Number(value) : value;
  return Number.isInteger(count) && count > 0 ? count : DEFAULT_ROLLING_COUNTS[period];
}

function localBoundary(now, period) {
  const boundary = new Date(now);
  if (period === "hour") {
    boundary.setMinutes(0, 0, 0);
    return boundary;
  }

  if (period === "week") {
    const daysSinceMonday = (boundary.getDay() + 6) % 7;
    boundary.setDate(boundary.getDate() - daysSinceMonday);
  } else if (period === "month") {
    boundary.setDate(1);
  }
  boundary.setHours(0, 0, 0, 0);
  return boundary;
}

function precedingBoundary(boundary, period, count) {
  if (period === "hour") return new Date(boundary.getTime() - count * 3_600_000);

  const start = new Date(boundary);
  if (period === "month") {
    start.setMonth(start.getMonth() - count);
  } else {
    const days = period === "week" ? count * 7 : count;
    start.setDate(start.getDate() - days);
  }
  start.setHours(0, 0, 0, 0);
  return start;
}

export function recorderWindow(selection, period, options, now = new Date()) {
  if (options?.use_trailing !== true) {
    if (selection?.startIso && selection?.endIso) {
      return { startIso: selection.startIso, endIso: selection.endIso, refreshWindow: null };
    }

    const start = localBoundary(now, "month");
    const end = precedingBoundary(start, "month", -1);
    return { startIso: start.toISOString(), endIso: end.toISOString(), refreshWindow: null };
  }

  const end = new Date(now);
  const boundary = localBoundary(end, period);
  const count = rollingCount(options.trailing_periods, period);
  let start = precedingBoundary(boundary, period, count);
  if (!Number.isFinite(start.getTime())) {
    start = precedingBoundary(boundary, period, DEFAULT_ROLLING_COUNTS[period]);
  }

  return {
    startIso: start.toISOString(),
    endIso: end.toISOString(),
    refreshWindow: Math.floor(end.getTime() / 60_000),
  };
}

function compactDate(date, format, includeYear = false) {
  const day = date.getDate();
  const year = date.getFullYear();
  if (format === "intl") {
    const month = SHORT_ENGLISH_MONTH.format(date);
    return includeYear ? `${day}-${month}-${year}` : `${day}-${month}`;
  }

  const month = date.getMonth() + 1;
  return includeYear ? `${day}. ${month}. ${year}` : `${day}. ${month}.`;
}

function monthLabel(date, language, includeYear) {
  const options = { month: "long" };
  if (includeYear) options.year = "numeric";
  return new Intl.DateTimeFormat(language, options).format(date);
}

function timeLabel(date, minutes = date.getMinutes()) {
  const hours = String(date.getHours()).padStart(2, "0");
  return `${hours}:${String(minutes).padStart(2, "0")}`;
}

function sameDay(start, end) {
  return start.getFullYear() === end.getFullYear()
    && start.getMonth() === end.getMonth()
    && start.getDate() === end.getDate();
}

export function dateAxisLabel(date, period, index, language, format) {
  if (date == null) return "";
  if (period === "hour") return timeLabel(date, 0);
  if (period === "month") {
    return monthLabel(date, language, index === 0 || date.getMonth() === 0);
  }
  return compactDate(date, format);
}

export function dateHoverTitle(start, end, period, format, language) {
  if (start == null) return "";
  if (end == null) return compactDate(start, format, true);
  if (period === "month") return monthLabel(start, language, true);
  if (period === "day") return compactDate(start, format, true);
  if (period === "week") {
    if (sameDay(start, end)) return compactDate(start, format, true);
    return `${compactDate(start, format)}–${compactDate(end, format)}`;
  }

  const startTime = timeLabel(start);
  const endTime = timeLabel(end);
  if (sameDay(start, end)) return `${compactDate(start, format)} ${startTime}–${endTime}`;

  const startDate = compactDate(start, format, true);
  const endDate = compactDate(end, format, true);
  return `${startDate} ${startTime} – ${endDate} ${endTime}`;
}
