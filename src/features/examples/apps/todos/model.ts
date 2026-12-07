/** The workspace's data: a task database, as plain data and pure functions (no Vue, no storage). */
import type { KitOption, Tone } from "../../../../libs/kit";

export const STATUSES = ["todo", "doing", "done"] as const;
export type Status = (typeof STATUSES)[number];

export const PRIORITIES = ["low", "medium", "high"] as const;
export type Priority = (typeof PRIORITIES)[number];

export const STATUS_LABELS: Record<Status, string> = { todo: "To do", doing: "In progress", done: "Done" };
export const STATUS_TONES: Record<Status, Tone> = { todo: "gray", doing: "blue", done: "green" };
export const PRIORITY_LABELS: Record<Priority, string> = { low: "Low", medium: "Medium", high: "High" };
export const PRIORITY_TONES: Record<Priority, Tone> = { low: "gray", medium: "orange", high: "red" };

export const STATUS_OPTIONS: KitOption[] = STATUSES.map((value) => ({ value, label: STATUS_LABELS[value] }));
export const PRIORITY_OPTIONS: KitOption[] = PRIORITIES.map((value) => ({ value, label: PRIORITY_LABELS[value] }));

export const VIEWS = ["table", "board", "list", "calendar"] as const;
export type View = (typeof VIEWS)[number];
export const VIEW_OPTIONS: KitOption[] = [
  { value: "table", label: "Table" },
  { value: "board", label: "Board" },
  { value: "list", label: "List" },
  { value: "calendar", label: "Calendar" },
];

export interface Task {
  id: string;
  title: string;
  status: Status;
  priority: Priority;
  /** `YYYY-MM-DD`, or "" for none. */
  due: string;
  notes: string;
}

/** Done is a status, not a flag of its own: checking a task moves it to done, unchecking back to to-do. */
export const isDone = (task: Task) => task.status === "done";

/** `YYYY-MM-DD` of a local date. */
export function isoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

/** The sample database, with due dates around `today` so the calendar always has something to show. */
export function sampleTasks(today: Date): Task[] {
  const due = (days: number) => isoDate(addDays(today, days));
  const task = (id: string, title: string, status: Status, priority: Priority, dueIn: number | null, notes = "") => ({
    id,
    title,
    status,
    priority,
    due: dueIn === null ? "" : due(dueIn),
    notes,
  });
  return [
    task("t1", "Write the project brief", "done", "high", -3, "Goals, scope and who it is for."),
    task("t2", "Sketch the database schema", "doing", "high", 1),
    task("t3", "Pick a UI library", "doing", "medium", 2, "Compare them side by side first."),
    task("t4", "Set up CI", "todo", "medium", 5),
    task("t5", "Write onboarding docs", "todo", "low", 9),
    task("t6", "Plan the launch", "todo", "high", null),
  ];
}

export interface Filter {
  /** Case-insensitive, on the title. */
  query: string;
  /** "all" or one status. */
  status: Status | "all";
}

export function filterTasks(tasks: readonly Task[], { query, status }: Filter): Task[] {
  const needle = query.trim().toLowerCase();
  return tasks.filter(
    (task) => (status === "all" || task.status === status) && task.title.toLowerCase().includes(needle),
  );
}

/** Tasks per status, in STATUSES order, each keeping the database's order. */
export function groupByStatus(tasks: readonly Task[]): Record<Status, Task[]> {
  const groups = Object.fromEntries(STATUSES.map((status) => [status, [] as Task[]])) as Record<Status, Task[]>;
  for (const task of tasks) groups[task.status].push(task);
  return groups;
}

/** Share of tasks done, 0–100, rounded; 0 without tasks. */
export function progress(tasks: readonly Task[]): number {
  return tasks.length === 0 ? 0 : Math.round((tasks.filter(isDone).length / tasks.length) * 100);
}

export interface CalendarDay {
  /** `YYYY-MM-DD` */
  date: string;
  day: number;
  /** Whether it is in the month shown, not the weeks around it. */
  inMonth: boolean;
}

/** The weeks (Monday first) covering `month`'s month, as whole weeks. */
export function monthGrid(month: Date): CalendarDay[][] {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  // Monday = 0 … Sunday = 6
  const start = addDays(first, -((first.getDay() + 6) % 7));
  const weeks: CalendarDay[][] = [];
  let day = start;
  do {
    const week: CalendarDay[] = [];
    for (let i = 0; i < 7; i++) {
      week.push({ date: isoDate(day), day: day.getDate(), inMonth: day.getMonth() === first.getMonth() });
      day = addDays(day, 1);
    }
    weeks.push(week);
  } while (day.getMonth() === first.getMonth());
  return weeks;
}

/** A saved database, task by task; anything malformed is dropped. Null when it isn't a list at all. */
export function parseTasks(saved: unknown): Task[] | null {
  if (!Array.isArray(saved)) return null;
  const oneOf = <T>(values: readonly T[], value: unknown): value is T => values.includes(value as T);
  return saved.flatMap((item): Task[] => {
    if (typeof item !== "object" || item === null) return [];
    const { id, title, status, priority, due, notes } = item as Record<string, unknown>;
    if (typeof id !== "string" || typeof title !== "string") return [];
    if (!oneOf(STATUSES, status) || !oneOf(PRIORITIES, priority)) return [];
    if (typeof due !== "string" || (due !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(due))) return [];
    return [{ id, title, status, priority, due, notes: typeof notes === "string" ? notes : "" }];
  });
}
