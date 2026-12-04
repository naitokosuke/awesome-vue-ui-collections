<!--
  The examples app's breadcrumb: a back button, then the trail (Examples › Todos › Vuetify). A crumb
  with siblings opens a menu of them on hover or focus, to switch to another example or library.
-->
<script setup lang="ts">
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import IconArrowLeft from "~icons/lucide/arrow-left";
import IconChevronDown from "~icons/lucide/chevron-down";
import IconChevronRight from "~icons/lucide/chevron-right";
import LibraryLogo from "../LibraryLogo.vue";
import type { Library } from "../libs/types";
import { travelName } from "./travel";

export interface CrumbItem {
  label: string;
  to: string;
  lib?: Library;
}

export interface Crumb extends CrumbItem {
  /** The label's view-transition name (travel.ts). */
  travel?: string;
  /** Its siblings, this crumb among them: shown on hover or focus when there are others. */
  menu?: { title?: string; items: CrumbItem[] }[];
  /** What the menu is, e.g. "Libraries". */
  menuLabel?: string;
}

const props = defineProps<{ crumbs: Crumb[] }>();

/** One level up, none at the top. */
const parent = computed(() => props.crumbs.at(-2));

const hasMenu = (crumb: Crumb) => (crumb.menu?.reduce((count, section) => count + section.items.length, 0) ?? 0) > 1;

/**
 * The crumb (by position: a choice changes its link) whose menu was just used or escaped: closed
 * until the pointer or focus leaves it. Escape gives focus back to the crumb; a choice drops it
 * (before closing, since focus leaving reopens it).
 */
const dismissed = ref<number | null>(null);

function dismiss(index: number, event: Event) {
  if (event.type === "keydown") {
    (event.currentTarget as HTMLElement).querySelector<HTMLElement>(":scope > .crumb")?.focus();
  } else {
    (document.activeElement as HTMLElement | null)?.blur();
  }
  dismissed.value = index;
}

/** Focus leaving a crumb (and its menu) altogether: it opens again next time. */
function leave(event: FocusEvent) {
  const crumb = event.currentTarget as HTMLElement;
  if (!crumb.contains(event.relatedTarget as Node | null)) dismissed.value = null;
}
</script>

<template>
  <!-- On every page at the same height, so moving between them moves nothing. -->
  <nav aria-label="Breadcrumb" class="crumbs">
    <RouterLink
      v-if="parent"
      class="up"
      :to="parent.to"
      :aria-label="`Back to ${parent.label}`"
      :title="`Back to ${parent.label}`"
    >
      <IconArrowLeft aria-hidden="true" />
    </RouterLink>
    <span v-else aria-hidden="true" class="up"><IconArrowLeft /></span>
    <ol>
      <li
        v-for="(crumb, i) in crumbs"
        :key="crumb.to"
        :class="{ 'has-menu': hasMenu(crumb), 'dismissed': dismissed === i }"
        @pointerleave="dismissed = null"
        @focusout="leave"
        @keydown.esc="dismiss(i, $event)"
      >
        <IconChevronRight v-if="i > 0" aria-hidden="true" class="separator" />
        <!-- The current page's crumb takes focus too when it has a menu, so the keyboard reaches it. -->
        <component
          :is="i === crumbs.length - 1 ? 'span' : RouterLink"
          v-bind="i === crumbs.length - 1
            ? { 'aria-current': 'page', 'tabindex': hasMenu(crumb) ? 0 : undefined }
            : { to: crumb.to }"
          class="crumb"
        >
          <LibraryLogo
            v-if="crumb.lib"
            :lib="crumb.lib"
            class="crumb-logo"
            :data-travel="travelName.libLogo(crumb.lib.id)"
          />
          <span class="crumb-label" :data-travel="crumb.travel">{{ crumb.label }}</span>
          <IconChevronDown v-if="hasMenu(crumb)" aria-hidden="true" class="caret" />
        </component>
        <div v-if="hasMenu(crumb)" class="menu" @click="dismiss(i, $event)">
          <nav :aria-label="crumb.menuLabel" class="menu-panel">
            <section v-for="(section, s) in crumb.menu" :key="section.title ?? s">
              <span v-if="section.title" class="menu-title">{{ section.title }}</span>
              <ul>
                <li v-for="item in section.items" :key="item.to">
                  <RouterLink class="menu-item" :to="item.to" :aria-current="item.to === crumb.to ? 'page' : undefined">
                    <LibraryLogo v-if="item.lib" :lib="item.lib" class="crumb-logo" />
                    {{ item.label }}
                  </RouterLink>
                </li>
              </ul>
            </section>
          </nav>
        </div>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.crumbs {
  position: sticky;
  inset-block-start: var(--avc-topbar-size);
  z-index: 9;
  display: flex;
  align-items: center;
  gap: var(--avc-space-3);
  box-sizing: border-box;
  block-size: var(--avc-crumbs-size);
  padding: 0 var(--avc-space-6);
  border-block-end: 1px solid var(--avc-color-border);
  background: var(--avc-color-bg);
  font-size: var(--avc-text-sm);

  /* As tall as the bar, so a menu hangs from its bottom edge. */
  & > ol {
    display: flex;
    align-self: stretch;
    min-inline-size: 0;
    margin: 0;
    padding: 0;
    list-style: none;

    & > li {
      /* Its menu's anchor, one per crumb. */
      anchor-name: --crumb;
      anchor-scope: --crumb;
      display: flex;
      align-items: center;
      min-inline-size: 0;
      white-space: nowrap;
    }
  }
}

.crumb {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  min-inline-size: 0;
  padding: var(--avc-space-1) var(--avc-space-2);
  border-radius: var(--avc-radius-sm);

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 0;
  }

  a& {
    color: var(--avc-color-text-muted);
    text-decoration: none;
  }

  &[aria-current] {
    color: var(--avc-color-text);
    font-weight: var(--avc-weight-semibold);
  }
}

a.crumb:hover,
.has-menu:not(.dismissed):is(:hover, :focus-within) > .crumb {
  background: var(--avc-color-subtle);
  color: var(--avc-color-text);
}

.crumb-label {
  overflow: hidden;
  text-overflow: ellipsis;
}

.crumb-logo {
  inline-size: 1.5rem;
  block-size: 1.5rem;
  padding: 0.1875rem;
  border-radius: var(--avc-radius-sm);
}

.caret {
  flex: none;
  margin-inline-start: calc(-1 * var(--avc-space-1));
  color: var(--avc-color-text-muted);
  font-size: 0.875em;
}

.separator {
  flex: none;
  color: var(--avc-color-text-muted);
}

/* Under its crumb, from the bar's bottom edge: the padding bridges the gap, so the pointer can
   cross it without the menu closing. Opens after a beat on hover (not as the pointer passes over),
   at once on focus, and closes after a beat too. */
.menu {
  /* Fixed, so the window is what it must fit in: it hangs to the right of its crumb, or else to the
     left, or else centred under it. */
  position: fixed;
  position-anchor: --crumb;
  position-area: block-end span-inline-end;
  position-try-fallbacks:
    block-end span-inline-start,
    block-end;
  padding-block-start: var(--avc-space-1);
  visibility: hidden;
  opacity: 0;
  /* Longhands: the dev server's style transform rewrites `visibility 0s 0.12s` into a 0.12s duration.
     Closing, it fades, then hides. */
  transition-property: opacity, visibility;
  transition-duration: 0.12s, 0s;
  transition-timing-function: ease-out;
  transition-delay: 0s, 0.12s;

  li:hover > & {
    transition-delay: 0.1s, 0.1s;
  }

  li:is(:hover, :focus-within):not(.dismissed) > & {
    visibility: visible;
    opacity: 1;
  }

  li:focus-within:not(.dismissed) > & {
    transition-delay: 0s, 0s;
  }
}

/* Its sections side by side, as many as fit the window, so a long list needs no scrolling. */
.menu-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 12rem));
  gap: 0 var(--avc-space-1);
  box-sizing: border-box;
  inline-size: max-content;
  max-inline-size: calc(100vw - var(--avc-space-4) * 2);
  max-block-size: calc(100dvh - var(--avc-chrome-size) - var(--avc-space-6));
  padding: var(--avc-space-1);
  overflow-y: auto;
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-surface);
  box-shadow: 0 8px 24px oklch(0% 0 0 / 0.25);

  & ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
}

.menu-title {
  display: block;
  padding: var(--avc-space-2) var(--avc-space-2) var(--avc-space-1);
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-xs, 0.75rem);
  font-weight: var(--avc-weight-regular);
}

.menu-item {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  padding: var(--avc-space-1) var(--avc-space-2);
  border-radius: var(--avc-radius-sm);
  color: var(--avc-color-text);
  text-decoration: none;

  &:hover {
    background: var(--avc-color-subtle);
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: -2px;
  }

  &[aria-current] {
    font-weight: var(--avc-weight-semibold);
  }
}

/* The back button, shown disabled at the top, so the trail always starts at the same place. */
.up {
  display: grid;
  flex: none;
  place-items: center;
  box-sizing: border-box;
  inline-size: 1.75rem;
  block-size: 1.75rem;
  padding: 0;
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-sm);

  span& {
    color: var(--avc-color-text-muted);
    opacity: 0.4;
  }

  a& {
    color: var(--avc-color-text);

    &:hover {
      background: var(--avc-color-subtle);
    }

    &:focus-visible {
      outline: var(--avc-focus-ring);
      outline-offset: 2px;
    }
  }
}

@media (width < 40rem) {
  .crumbs {
    padding-inline: var(--avc-space-4);
  }
}
</style>
