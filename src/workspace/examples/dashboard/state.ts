import { reactive, watch } from "vue";
import { defaultFilters, type Filters, isIsoDate, isoDate, parseFilters, type Period, periodRange } from "./model";

const STORAGE_KEY = "avc-example-dashboard";

const today = () => isoDate(new Date());

/**
 * The dashboard's filters, shared by every library's build: switching libraries keeps the same range
 * and search, so the pages compare like for like. Saved per viewer; the page works the same without it.
 */
export const filters = reactive<Filters>(restore());

watch(filters, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {}
});

function restore(): Filters {
  try {
    return parseFilters(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"), today());
  } catch {
    return defaultFilters(today());
  }
}

/** A preset period moves the range to end today; "custom" keeps the range. */
export function setPeriod(period: Period) {
  filters.period = period;
  if (period !== "custom") Object.assign(filters, periodRange(period, today()));
}

/** Moves one end of the range, keeping it in order; an emptied date is ignored. */
export function setRange(end: "from" | "to", date: string) {
  if (!isIsoDate(date) || date === filters[end]) return;
  filters[end] = date;
  if (filters.from > filters.to) filters[end === "from" ? "to" : "from"] = date;
  filters.period = "custom";
}

export function resetFilters() {
  Object.assign(filters, defaultFilters(today()));
}
