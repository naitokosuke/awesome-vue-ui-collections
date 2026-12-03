import { nanoid } from "nanoid";
import { reactive, watch } from "vue";
import { parseTasks, sampleTasks, type Task } from "./model";

const STORAGE_KEY = "awesome-vue-ui-collections:workspace";

/**
 * The task database, shared by every library's workspace page: switching libraries keeps the same
 * tasks, so the pages compare like for like. Saved per viewer; the page works the same without it.
 */
export const tasks = reactive<Task[]>(restore() ?? sampleTasks(new Date()));

watch(tasks, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {}
});

function restore(): Task[] | null {
  try {
    return parseTasks(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"));
  } catch {
    return null;
  }
}

export function addTask(fields: Partial<Omit<Task, "id">> = {}): Task {
  tasks.push({ title: "", status: "todo", priority: "medium", due: "", notes: "", ...fields, id: nanoid(8) });
  return tasks.at(-1)!;
}

export function updateTask(id: string, patch: Partial<Omit<Task, "id">>) {
  const task = tasks.find((task) => task.id === id);
  if (task) Object.assign(task, patch);
}

export function removeTask(id: string) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index !== -1) tasks.splice(index, 1);
}

export function resetTasks() {
  tasks.splice(0, tasks.length, ...sampleTasks(new Date()));
}
