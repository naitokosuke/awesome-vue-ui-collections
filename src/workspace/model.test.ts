import { describe, expect, test } from "vite-plus/test";
import { filterTasks, groupByStatus, isoDate, monthGrid, parseTasks, progress, sampleTasks, type Task } from "./model";

const today = new Date(2026, 11, 3);

describe("sampleTasks", () => {
  test("dates its tasks around today", () => {
    const dues = sampleTasks(today).flatMap((task) => task.due || []);
    expect(dues).toContain("2026-12-04");
    expect(dues.every((due) => due >= "2026-11-30" && due <= "2026-12-12")).toBe(true);
  });
});

test("filterTasks matches the title case-insensitively, and the status", () => {
  const tasks = sampleTasks(today);
  expect(filterTasks(tasks, { query: "SCHEMA", status: "all" }).map((t) => t.id)).toEqual(["t2"]);
  expect(filterTasks(tasks, { query: "", status: "done" }).map((t) => t.id)).toEqual(["t1"]);
  expect(filterTasks(tasks, { query: "  ", status: "all" })).toHaveLength(tasks.length);
});

test("groupByStatus keeps every status, in order", () => {
  const groups = groupByStatus(sampleTasks(today));
  expect(Object.keys(groups)).toEqual(["todo", "doing", "done"]);
  expect(groups.doing.map((t) => t.id)).toEqual(["t2", "t3"]);
  expect(groupByStatus([])).toEqual({ todo: [], doing: [], done: [] });
});

test("progress is the rounded share of done tasks", () => {
  expect(progress([])).toBe(0);
  expect(progress(sampleTasks(today))).toBe(17);
});

describe("monthGrid", () => {
  test("covers the month in whole weeks, Monday first", () => {
    const weeks = monthGrid(new Date(2026, 11, 15));
    expect(weeks).toHaveLength(5);
    expect(weeks[0]![0]).toEqual({ date: "2026-11-30", day: 30, inMonth: false });
    expect(weeks.at(-1)!.at(-1)).toEqual({ date: "2027-01-03", day: 3, inMonth: false });
    expect(weeks.flat().filter((day) => day.inMonth)).toHaveLength(31);
  });

  test("starts on the 1st when it is a Monday", () => {
    expect(monthGrid(new Date(2026, 5, 1))[0]![0]!.date).toBe("2026-06-01");
  });
});

test("isoDate pads month and day", () => {
  expect(isoDate(new Date(2026, 0, 5))).toBe("2026-01-05");
});

test("parseTasks drops malformed tasks and rejects non-lists", () => {
  const good: Task = { id: "a", title: "A", status: "todo", priority: "low", due: "", notes: "" };
  expect(parseTasks({})).toBeNull();
  expect(
    parseTasks([good, { ...good, status: "nope" }, { ...good, due: "tomorrow" }, null, { ...good, notes: 1 }]),
  ).toEqual([good, good]);
});
