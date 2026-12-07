/**
 * The dashboard's data: a shop's daily stats and orders, generated from a seed per day (so any date
 * range has data and every viewer sees the same numbers), and pure functions over them.
 */
import type { KitOption, Tone } from "../../../../libs/kit";

export const PERIODS = ["7", "30", "90", "custom"] as const;
export type Period = (typeof PERIODS)[number];
export const PERIOD_OPTIONS: KitOption[] = [
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 90 days" },
  { value: "custom", label: "Custom" },
];

export const ORDER_STATUSES = ["paid", "pending", "shipped", "refunded"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  paid: "Paid",
  pending: "Pending",
  shipped: "Shipped",
  refunded: "Refunded",
};
export const ORDER_STATUS_TONES: Record<OrderStatus, Tone> = {
  paid: "green",
  pending: "orange",
  shipped: "blue",
  refunded: "red",
};
export const ORDER_STATUS_OPTIONS: KitOption[] = ORDER_STATUSES.map((value) => ({
  value,
  label: ORDER_STATUS_LABELS[value],
}));

export const TABS: KitOption[] = [
  { value: "overview", label: "Overview" },
  { value: "orders", label: "Orders" },
];
export type Tab = "overview" | "orders";

/** One day's numbers. */
export interface DayStats {
  /** `YYYY-MM-DD` */
  date: string;
  visitors: number;
  orders: number;
  revenue: number;
  activeUsers: number;
}

export interface OrderItem {
  product: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  /** `YYYY-MM-DD` */
  date: string;
  customer: string;
  email: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
}

/** What the whole dashboard is narrowed to. */
export interface Filters {
  period: Period;
  /** `YYYY-MM-DD`, inclusive. */
  from: string;
  /** `YYYY-MM-DD`, inclusive. */
  to: string;
  /** Case-insensitive, on the order id and the customer. */
  query: string;
  status: OrderStatus | "all";
}

const DAY_MS = 86_400_000;
const SEED = 0x5eed;

/** Days since 1970-01-01 of a `YYYY-MM-DD` date, in UTC so no time zone shifts it. */
export const dayNumber = (date: string) => Math.round(Date.parse(`${date}T00:00:00Z`) / DAY_MS);
export const fromDayNumber = (day: number) => new Date(day * DAY_MS).toISOString().slice(0, 10);
export const shiftDate = (date: string, days: number) => fromDayNumber(dayNumber(date) + days);

/** `YYYY-MM-DD` of a local date. */
export function isoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export const isIsoDate = (value: unknown): value is string =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

/** A small seeded generator (mulberry32): the same seed always gives the same numbers in [0, 1). */
export function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };
}

const rngFor = (date: string, salt: number) => random(Math.imul(dayNumber(date), 2_654_435_761) ^ SEED ^ salt);

/** A day's numbers: a slow upward trend, busier weekends and noise. */
export function dayStats(date: string): DayStats {
  const next = rngFor(date, 1);
  const day = dayNumber(date);
  const weekday = (day + 4) % 7; // 0 = Sunday
  const trend = 1 + (day - 20_000) / 2000;
  const weekend = weekday === 0 || weekday === 6 ? 1.25 : 1;
  const visitors = Math.round(1200 * trend * weekend * (0.8 + next() * 0.4));
  const orders = Math.round(visitors * (0.022 + next() * 0.016));
  const revenue = Math.round(orders * (48 + next() * 30));
  const activeUsers = Math.round(visitors * (0.3 + next() * 0.1));
  return { date, visitors, orders, revenue, activeUsers };
}

/** Every day from `from` to `to`, inclusive; none when `from` is after `to`. */
export function daysBetween(from: string, to: string): string[] {
  const start = dayNumber(from);
  const end = dayNumber(to);
  return Array.from({ length: Math.max(0, end - start + 1) }, (_, i) => fromDayNumber(start + i));
}

export interface Summary {
  revenue: number;
  orders: number;
  /** Orders per visitor, as a percentage. */
  conversion: number;
  /** Daily active users, averaged over the days. */
  activeUsers: number;
}

export function summarize(days: readonly DayStats[]): Summary {
  const sum = (key: "visitors" | "orders" | "revenue" | "activeUsers") =>
    days.reduce((total, day) => total + day[key], 0);
  const visitors = sum("visitors");
  return {
    revenue: sum("revenue"),
    orders: sum("orders"),
    conversion: visitors === 0 ? 0 : (sum("orders") / visitors) * 100,
    activeUsers: days.length === 0 ? 0 : Math.round(sum("activeUsers") / days.length),
  };
}

/** The range and the one of the same length just before it, for comparison. */
export function compareRanges(from: string, to: string) {
  const length = dayNumber(to) - dayNumber(from) + 1;
  return {
    current: summarize(daysBetween(from, to).map(dayStats)),
    previous: summarize(daysBetween(shiftDate(from, -length), shiftDate(from, -1)).map(dayStats)),
  };
}

/** Change from `previous` to `current` in percent, or null when there's nothing to compare with. */
export function percentChange(current: number, previous: number): number | null {
  return previous === 0 ? null : ((current - previous) / previous) * 100;
}

export const changeTone = (change: number | null): Tone =>
  change === null || Math.abs(change) < 0.05 ? "gray" : change > 0 ? "green" : "red";

export function formatChange(change: number | null): string {
  if (change === null) return "–";
  if (Math.abs(change) < 0.05) return "0.0%";
  return `${change > 0 ? "▲" : "▼"} ${Math.abs(change).toFixed(1)}%`;
}

export const formatMoney = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const formatNumber = (value: number) => value.toLocaleString("en-US");
export const formatPercent = (value: number) => `${value.toFixed(2)}%`;
export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export interface Bar {
  label: string;
  revenue: number;
}

/** Revenue in up to ~31 bars: per day for a month or less, per week up to half a year, else per month. */
export function revenueBars(from: string, to: string): Bar[] {
  const days = daysBetween(from, to).map(dayStats);
  if (days.length <= 31) return days.map((day) => ({ label: formatDate(day.date), revenue: day.revenue }));
  const bars: Bar[] = [];
  const byMonth = days.length > 183;
  let key = "";
  for (const day of days) {
    const index = dayNumber(day.date) - dayNumber(from);
    const next = byMonth ? day.date.slice(0, 7) : String(Math.floor(index / 7));
    if (next !== key) {
      key = next;
      const label = byMonth
        ? new Date(`${day.date}T00:00:00Z`).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
            timeZone: "UTC",
          })
        : `Week of ${formatDate(day.date)}`;
      bars.push({ label, revenue: 0 });
    }
    bars.at(-1)!.revenue += day.revenue;
  }
  return bars;
}

export interface Goal {
  label: string;
  value: number;
  target: number;
  /** 0–100, rounded and capped. */
  progress: number;
}

/** The period's goals: targets per day, scaled to its length, and a conversion target. */
export function goals(summary: Summary, days: number): Goal[] {
  const goal = (label: string, value: number, target: number) => ({
    label,
    value,
    target,
    progress: target === 0 ? 0 : Math.min(100, Math.round((value / target) * 100)),
  });
  return [
    goal("Revenue", summary.revenue, 4000 * days),
    goal("Orders", summary.orders, 60 * days),
    goal("Conversion", summary.conversion, 3.5),
  ];
}

const FIRST_NAMES = ["Ada", "Ben", "Chloe", "Dev", "Emma", "Felix", "Grace", "Hugo", "Iris", "Jonas", "Kai", "Lena"];
const LAST_NAMES = ["Archer", "Brooks", "Chen", "Diaz", "Evans", "Fischer", "Garcia", "Hall", "Ito", "Jensen"];
const PRODUCTS: [string, number][] = [
  ["Canvas tote", 24],
  ["Ceramic mug", 18],
  ["Linen shirt", 64],
  ["Wool scarf", 42],
  ["Notebook set", 15],
  ["Desk lamp", 79],
  ["Water bottle", 22],
];

/** The orders placed on a day, a sample of the day's orders (0–2), newest first, as of `today`. */
export function ordersOn(date: string, today: string): Order[] {
  const next = rngFor(date, 2);
  const pick = <T>(list: readonly T[]) => list[Math.floor(next() * list.length)]!;
  const count = Math.floor(next() * 3);
  const age = dayNumber(today) - dayNumber(date);
  return Array.from({ length: count }, (_, k) => {
    const first = pick(FIRST_NAMES);
    const last = pick(LAST_NAMES);
    const items = Array.from({ length: 1 + Math.floor(next() * 3) }, () => {
      const [product, price] = pick(PRODUCTS);
      return { product, quantity: 1 + Math.floor(next() * 2), price };
    });
    const roll = next();
    // Recent orders are still pending; older ones have shipped.
    const status: OrderStatus = roll < 0.08 ? "refunded" : age < 2 ? "pending" : roll < 0.5 ? "paid" : "shipped";
    return {
      id: `#${(dayNumber(date) - 19_000) * 3 + (count - 1 - k)}`,
      date,
      customer: `${first} ${last}`,
      email: `${first}.${last}@example.com`.toLowerCase(),
      status,
      items,
      total: items.reduce((total, item) => total + item.price * item.quantity, 0),
    };
  });
}

/** Orders in the range, newest first. */
export const ordersBetween = (from: string, to: string, today: string): Order[] =>
  daysBetween(from, to)
    .reverse()
    .flatMap((date) => ordersOn(date, today));

export function filterOrders(orders: readonly Order[], { query, status }: Pick<Filters, "query" | "status">) {
  const needle = query.trim().toLowerCase();
  return orders.filter(
    (order) =>
      (status === "all" || order.status === status) &&
      (order.id.includes(needle) || order.customer.toLowerCase().includes(needle)),
  );
}

/** The last `days` days up to `today`. */
export function periodRange(period: Exclude<Period, "custom">, today: string) {
  return { from: shiftDate(today, -(Number(period) - 1)), to: today };
}

export function defaultFilters(today: string): Filters {
  return { period: "30", ...periodRange("30", today), query: "", status: "all" };
}

/** Saved filters, field by field; anything malformed falls back to the default. */
export function parseFilters(saved: unknown, today: string): Filters {
  const filters = defaultFilters(today);
  if (typeof saved !== "object" || saved === null) return filters;
  const { period, from, to, query, status } = saved as Record<string, unknown>;
  const oneOf = <T>(values: readonly T[], value: unknown): value is T => values.includes(value as T);
  if (oneOf(PERIODS, period)) filters.period = period;
  if (filters.period === "custom" && isIsoDate(from) && isIsoDate(to) && from <= to)
    Object.assign(filters, { from, to });
  else if (filters.period !== "custom") Object.assign(filters, periodRange(filters.period, today));
  else filters.period = "30";
  if (typeof query === "string") filters.query = query;
  if (status === "all" || oneOf(ORDER_STATUSES, status)) filters.status = status;
  return filters;
}
