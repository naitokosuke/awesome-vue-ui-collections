import { describe, expect, test } from "vite-plus/test";
import {
  changeTone,
  compareRanges,
  dayStats,
  daysBetween,
  defaultFilters,
  filterOrders,
  formatChange,
  goals,
  ordersBetween,
  parseFilters,
  percentChange,
  periodRange,
  revenueBars,
  summarize,
} from "./model";

const today = "2026-12-04";

describe("dayStats", () => {
  test("is the same every time for a day, and differs between days", () => {
    expect(dayStats("2026-11-01")).toEqual(dayStats("2026-11-01"));
    expect(dayStats("2026-11-01")).not.toEqual({ ...dayStats("2026-11-02"), date: "2026-11-01" });
  });

  test("has orders out of its visitors", () => {
    const day = dayStats("2026-11-01");
    expect(day.orders).toBeGreaterThan(0);
    expect(day.orders).toBeLessThan(day.visitors);
    expect(day.revenue).toBeGreaterThan(day.orders);
  });
});

describe("daysBetween", () => {
  test("is inclusive and crosses months", () => {
    expect(daysBetween("2026-11-29", "2026-12-02")).toEqual(["2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02"]);
  });

  test("is empty when the range is backwards", () => {
    expect(daysBetween("2026-12-02", "2026-12-01")).toEqual([]);
  });
});

describe("periodRange", () => {
  test("ends today and spans the period", () => {
    expect(periodRange("7", today)).toEqual({ from: "2026-11-28", to: today });
    expect(daysBetween(periodRange("90", today).from, today)).toHaveLength(90);
  });
});

describe("summarize", () => {
  test("adds up the days, conversion as orders per visitor", () => {
    const days = [
      { date: "a", visitors: 100, orders: 2, revenue: 100, activeUsers: 30 },
      { date: "b", visitors: 300, orders: 6, revenue: 500, activeUsers: 50 },
    ];
    expect(summarize(days)).toEqual({ revenue: 600, orders: 8, conversion: 2, activeUsers: 40 });
  });

  test("is all zero without days", () => {
    expect(summarize([])).toEqual({ revenue: 0, orders: 0, conversion: 0, activeUsers: 0 });
  });
});

describe("compareRanges", () => {
  test("compares with the same number of days just before", () => {
    const { current, previous } = compareRanges("2026-11-28", "2026-12-04");
    expect(current).toEqual(summarize(daysBetween("2026-11-28", "2026-12-04").map(dayStats)));
    expect(previous).toEqual(summarize(daysBetween("2026-11-21", "2026-11-27").map(dayStats)));
  });
});

describe("percentChange", () => {
  test("is relative to the previous value", () => {
    expect(percentChange(120, 100)).toBe(20);
    expect(percentChange(75, 100)).toBe(-25);
  });

  test("is null with nothing to compare with", () => {
    expect(percentChange(5, 0)).toBeNull();
  });

  test("is shown with an arrow and a tone", () => {
    expect([formatChange(12.345), changeTone(12.345)]).toEqual(["▲ 12.3%", "green"]);
    expect([formatChange(-4), changeTone(-4)]).toEqual(["▼ 4.0%", "red"]);
    expect([formatChange(null), changeTone(null)]).toEqual(["–", "gray"]);
  });
});

describe("revenueBars", () => {
  test("is per day up to a month", () => {
    const bars = revenueBars("2026-11-28", today);
    expect(bars).toHaveLength(7);
    expect(bars[0]).toEqual({ label: "Nov 28", revenue: dayStats("2026-11-28").revenue });
  });

  test("is per week for 90 days, keeping the total", () => {
    const { from } = periodRange("90", today);
    const bars = revenueBars(from, today);
    expect(bars).toHaveLength(13);
    expect(bars.reduce((sum, bar) => sum + bar.revenue, 0)).toBe(
      summarize(daysBetween(from, today).map(dayStats)).revenue,
    );
  });

  test("is per month past half a year", () => {
    expect(revenueBars("2026-01-01", "2026-12-31")).toHaveLength(12);
  });
});

describe("goals", () => {
  test("scale targets with the period and cap progress at 100", () => {
    const [revenue, orders, conversion] = goals({ revenue: 10_000, orders: 900, conversion: 7, activeUsers: 0 }, 10);
    expect(revenue).toMatchObject({ target: 40_000, progress: 25 });
    expect(orders).toMatchObject({ target: 600, progress: 100 });
    expect(conversion).toMatchObject({ target: 3.5, progress: 100 });
  });
});

describe("orders", () => {
  const orders = ordersBetween("2026-10-01", today, today);

  test("are newest first with unique ids", () => {
    expect(orders.length).toBeGreaterThan(20);
    const dates = orders.map((order) => order.date);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(new Set(orders.map((order) => order.id)).size).toBe(orders.length);
  });

  test("total their items", () => {
    for (const order of orders)
      expect(order.total).toBe(order.items.reduce((sum, item) => sum + item.price * item.quantity, 0));
  });

  test("filter by id, customer and status", () => {
    const [first] = orders;
    expect(filterOrders(orders, { query: first!.id, status: "all" })).toEqual([first]);
    const byName = filterOrders(orders, { query: first!.customer.toUpperCase(), status: "all" });
    expect(byName.every((order) => order.customer === first!.customer)).toBe(true);
    const shipped = filterOrders(orders, { query: "", status: "shipped" });
    expect(shipped.length).toBeGreaterThan(0);
    expect(shipped.every((order) => order.status === "shipped")).toBe(true);
  });
});

describe("parseFilters", () => {
  test("keeps what's valid and recomputes a period's range for today", () => {
    expect(
      parseFilters({ period: "7", from: "2020-01-01", to: "2020-01-02", query: "ada", status: "paid" }, today),
    ).toEqual({ period: "7", from: "2026-11-28", to: today, query: "ada", status: "paid" });
  });

  test("keeps a custom range", () => {
    expect(parseFilters({ period: "custom", from: "2026-01-01", to: "2026-02-01" }, today)).toMatchObject({
      period: "custom",
      from: "2026-01-01",
      to: "2026-02-01",
    });
  });

  test("falls back to the default", () => {
    expect(parseFilters(null, today)).toEqual(defaultFilters(today));
    expect(parseFilters({ period: "custom", from: "x", to: "2026-01-01", status: "lost" }, today)).toEqual(
      defaultFilters(today),
    );
  });
});
