<!--
  The code page: two libraries of one kind side by side, each with what it renders for the same
  small UI and, under it, its code for it (written the way that library's docs would, and editable,
  compiled in the browser as it's typed). Laid out like the compare page: the kind tabs (the
  same choice as there), then the part, then the two libraries, by default its first two columns.
-->
<script setup lang="ts">
import { computed, nextTick, reactive, ref, useTemplateRef, watch, watchEffect } from "vue";
import { KIND_LABELS, orderColumns } from "../../shared/board";
import type { Kind } from "../../libs/types";
import { KINDS } from "../../libs/types";
import RadioGroup from "../../shared/ui/RadioGroup.vue";
import { controls } from "../../shared/store";
import TopBar from "../../shared/ui/TopBar.vue";
import { useSelectionRect } from "../../shared/useSelectionRect";
import { workspaceLibraries } from "../../shared/kits";
import LibraryPane from "./LibraryPane.vue";
import { KIND_PARTS, PARTS, provides, type Subject } from "./sources";
import { ACCENTS, RADII, SPACES, theme, themeVars } from "./theme";

const RADIUS_OPTIONS = Object.keys(RADII) as [keyof typeof RADII, keyof typeof RADII, ...(keyof typeof RADII)[]];
const SPACE_OPTIONS = Object.keys(SPACES) as [keyof typeof SPACES, keyof typeof SPACES, ...(keyof typeof SPACES)[]];

/** The part picked last; shown when the tab has it. */
const chosen = ref<Subject>("Button");

/** As the compare page names its choices: lower case, words apart (`TextInput` → `text input`). */
const label = (subject: Subject) => subject.replace(/(?<=[a-z])(?=[A-Z])/g, " ").toLowerCase();

/** Each kind with two libraries or more to compare, in the compare page's column order. */
const kinds = computed(() =>
  KINDS.map((kind) => ({
    kind,
    libs: orderColumns(
      workspaceLibraries.filter((lib) => lib.kind === kind),
      controls.order[kind],
    ),
  })).filter((group) => group.libs.length >= 2),
);
const current = computed(() => kinds.value.find((group) => group.kind === controls.kind) ?? kinds.value[0]!);

/** The tab's parts: its kind's (KIND_PARTS) that any of its libraries provides (a library without one says so in its pane). */
const subjects = computed(
  () =>
    [
      "Setup",
      ...KIND_PARTS[current.value.kind].filter((part) => current.value.libs.some((lib) => provides(lib.id, part))),
    ] as [Subject, Subject, ...Subject[]],
);
/** The part shown: the one picked, or the tab's first when it has no such part. */
const subject = computed<Subject>({
  get: () => (subjects.value.includes(chosen.value) ? chosen.value : subjects.value[1]),
  set: (value) => {
    chosen.value = value;
  },
});

/** The two libraries shown for each kind, by id: its first two columns until another is picked. */
const picked = reactive(
  Object.fromEntries(kinds.value.map((group) => [group.kind, group.libs.slice(0, 2).map((lib) => lib.id)])) as Partial<
    Record<Kind, string[]>
  >,
);

// The view is in the address (`?part=Dialog&libs=vuetify,element-plus`), so a reload keeps it and
// a link shares it. One library (`?libs=vuetify`, as the other pages link it) is shown beside the
// first other of its kind. Libraries of different kinds, or unknown ones, are ignored.
const query = new URLSearchParams(location.search);
const fromQuery = query.get("part");
if (fromQuery && ["Setup", ...PARTS].includes(fromQuery)) chosen.value = fromQuery as Subject;
const libsFromQuery = query.get("libs")?.split(",").slice(0, 2) ?? [];
const kindFromQuery = kinds.value.find(
  (group) => libsFromQuery.length > 0 && libsFromQuery.every((id) => group.libs.some((lib) => lib.id === id)),
);
if (kindFromQuery) {
  controls.kind = kindFromQuery.kind;
  const other = kindFromQuery.libs.find((lib) => lib.id !== libsFromQuery[0])!.id;
  picked[kindFromQuery.kind] = libsFromQuery.length === 2 ? libsFromQuery : [libsFromQuery[0]!, other];
}
watchEffect(() => {
  const params = new URLSearchParams({ part: subject.value, libs: picked[current.value.kind]!.join(",") });
  history.replaceState(history.state, "", `?${params.toString().replaceAll("%2C", ",")}`);
});

// On a narrow screen the parts scroll sideways: the one shown is kept in view, also one from the address.
const parts = useTemplateRef<HTMLElement>("parts");
watch(
  [subject, () => current.value.kind],
  async () => {
    await nextTick();
    const label = parts.value?.querySelector("input:checked + label");
    const box = parts.value;
    if (!label || !box) return;
    const { left, right } = label.getBoundingClientRect();
    const bounds = box.getBoundingClientRect();
    if (left < bounds.left || right > bounds.right)
      box.scrollLeft += left - bounds.left - (bounds.width - (right - left)) / 2;
  },
  { immediate: true },
);

const tabs = useTemplateRef<HTMLElement>("tabs");
const indicator = useSelectionRect(tabs, ".avc-tab:has(:checked)", () => current.value.kind);
</script>

<template>
  <div class="shell" :class="{ 'is-dark': controls.isDark }">
    <TopBar page="code" />
    <main class="avc-page">
      <h1 class="avc-visually-hidden">Code</h1>
      <!-- The compare page's kind tabs, the same choice: a library is compared with its own kind. -->
      <div ref="tabs" aria-label="Library kind" class="avc-tabs" role="radiogroup">
        <label v-for="group in kinds" :key="group.kind" class="avc-tab">
          <input v-model="controls.kind" name="kind" type="radio" :value="group.kind">
          {{ KIND_LABELS[group.kind].name.toLowerCase() }}
          <span class="avc-count">{{ group.libs.length }}</span>
        </label>
        <span
          v-if="indicator"
          aria-hidden="true"
          class="avc-tab-indicator"
          :style="{ translate: `${indicator.x}px ${indicator.y + indicator.height}px`, width: `${indicator.width}px` }"
        />
      </div>

      <div ref="parts" class="parts">
        <RadioGroup v-model="subject" :options="subjects" legend="Part" name="part">
          <template #option="{ option }">{{ label(option) }}</template>
        </RadioGroup>
      </div>

      <!-- Headless libraries ship no look: their code styles itself from these variables, set here. -->
      <section v-if="current.kind === 'headless'" aria-label="Style" class="style">
        <div class="facet">
          <span aria-hidden="true" class="facet-label">accent</span>
          <RadioGroup v-model="theme.accent" appearance="swatches" :options="ACCENTS" legend="Accent" name="accent">
            <template #option="{ option }">
              <span class="swatch" :style="{ background: option }" />
              <span class="avc-visually-hidden">{{ option }}</span>
            </template>
          </RadioGroup>
        </div>
        <div class="facet">
          <span aria-hidden="true" class="facet-label">radius</span>
          <RadioGroup v-model="theme.radius" :options="RADIUS_OPTIONS" legend="Radius" name="radius" />
        </div>
        <div class="facet">
          <span aria-hidden="true" class="facet-label">space</span>
          <RadioGroup v-model="theme.space" :options="SPACE_OPTIONS" legend="Space" name="space" />
        </div>
        <code class="vars">{{
          Object.entries(themeVars)
            .map(([name, value]) => `${name}: ${value};`)
            .join(" ")
        }}</code>
      </section>

      <div class="panes">
        <LibraryPane
          v-for="(_, pane) in picked[current.kind]"
          :key="`${current.kind}-${pane}`"
          v-model:lib="picked[current.kind]![pane]!"
          :libraries="current.libs"
          :subject
          :index="pane"
        />
      </div>
    </main>
  </div>
</template>

<style scoped>
/* As far from the tabs as the compare page's options are. */
.parts {
  margin-block: var(--avc-space-4);
  overflow-x: auto;
}

/* Like the compare page's options: a label, then its choices; the variables they set at the end. */
.style {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-3) var(--avc-space-6);
  margin-block: 0 var(--avc-space-4);
}

.facet {
  display: flex;
  align-items: center;
  gap: var(--avc-space-3);
}

.facet-label {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.swatch {
  display: block;
  inline-size: 1rem;
  block-size: 1rem;
  border-radius: var(--avc-radius-full);
}

.vars {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

/* Each pane's head, code and result are rows here, so the two results start on the same line. */
.panes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: var(--avc-space-5);
}

/* Narrow: the panes stack. */
@media (width < 60rem) {
  .panes {
    grid-template-columns: minmax(0, 1fr);
    row-gap: var(--avc-space-6);
  }
}
</style>
