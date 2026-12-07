import { computed, reactive, readonly, toRefs, watch } from "vue";
import {
  COLORS,
  type Controls,
  DARK_COLORS,
  DEMOS,
  type DemoKey,
  KINDS,
  type MountContext,
  SIZES,
} from "../libs/types";

const STORAGE_KEY = "awesome-vue-ui-collections:controls";

/** Owned by the shell; library apps get it read-only through their mount context. */
export const controls = reactive<Controls>({
  size: "medium",
  disabled: Object.fromEntries(DEMOS.map((demo) => [demo, false])) as Record<DemoKey, boolean>,
  isDark: typeof matchMedia === "function" && matchMedia("(prefers-color-scheme: dark)").matches,
  stats: true,
  label: "Click me",
  kind: "styled",
  color: null,
  order: {},
  ...restore(),
});

// Per-viewer convenience only; the page works the same without it.
watch(controls, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {}
});

function restore(): Partial<Controls> {
  try {
    return parseControls(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}"));
  } catch {
    return {};
  }
}

/** Saved controls, field by field; anything missing, outdated or invalid is left out (keeps its default). */
export function parseControls(saved: unknown): Partial<Controls> {
  if (typeof saved !== "object" || saved === null) return {};
  const { size, disabled, isDark, stats, label, kind, color, order } = saved as Record<string, unknown>;
  const restored: Partial<Controls> = {};
  if (oneOf(SIZES, size)) restored.size = size;
  // `disabled` used to be one boolean for every row.
  if (typeof disabled === "object" && disabled !== null) {
    const rows = disabled as Record<string, unknown>;
    restored.disabled = Object.fromEntries(DEMOS.map((demo) => [demo, rows[demo] === true])) as Record<
      DemoKey,
      boolean
    >;
  }
  if (typeof isDark === "boolean") restored.isDark = isDark;
  if (typeof stats === "boolean") restored.stats = stats;
  if (typeof label === "string") restored.label = label;
  if (oneOf(KINDS, kind)) restored.kind = kind;
  if (color === null || oneOf(Object.values(COLORS), color)) restored.color = color;
  // Ids aren't checked against the libraries: a removed one is skipped when ordering (see orderColumns).
  if (typeof order === "object" && order !== null && !Array.isArray(order)) {
    const tabs = order as Record<string, unknown>;
    restored.order = Object.fromEntries(
      KINDS.flatMap((kind) => {
        const ids = tabs[kind];
        return Array.isArray(ids) && ids.every((id) => typeof id === "string") ? [[kind, ids]] : [];
      }),
    );
  }
  return restored;
}

function oneOf<T>(values: readonly T[], value: unknown): value is T {
  return values.includes(value as T);
}

/** The shell's controls as every library reads them: live, read-only, and the color as shown in the current mode. */
export const libraryControls: MountContext["controls"] = readonly(
  reactive({
    ...toRefs(controls),
    color: computed(() =>
      controls.color && controls.isDark ? (DARK_COLORS[controls.color] ?? controls.color) : controls.color,
    ),
  }),
);
