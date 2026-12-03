/**
 * The contract every library implements for the workspace page: a small set of primitives, each
 * built from the library's own components. The workspace (Workspace.vue and its views) is written
 * once against this contract, so every library's page is the same app with only the primitives
 * swapped.
 *
 * A library's kit lives in `src/libs/<id>/kit/` and its `index.ts` default-exports `defineKit({…})`.
 * Each primitive is a component whose props, emits and slots are the ones below: kit components
 * declare them with `defineProps<KitXxxProps>()` / `defineEmits<KitXxxEmits>()` so a change here
 * breaks every kit at type-check time, and src/workspace/Workspace.test.ts drives every kit in a
 * real browser through the accessible names set here.
 *
 * Rules every primitive follows:
 * - `ariaLabel` is the accessible name of the control the user operates (the <input>, <textarea>,
 *   the checkbox, the select's trigger). TextInput is a `textbox` and Checkbox a `checkbox` by role,
 *   so `getByRole("textbox" | "checkbox", { name: ariaLabel })` finds them; a Checkbox toggles on Space.
 * - Dialog: `role="dialog"`, its title shown as its heading, its fields reachable inside it.
 * - Popups and dialogs render into the library's overlay host (`useMountContext().overlay`), inside
 *   its CSS scope, and never lock or restyle <body>.
 * - The library's primary color and dark mode follow `useMountContext().controls`.
 */
import type { Component } from "vue";

/** A choice in a Select or Tabs. */
export interface KitOption {
  value: string;
  label: string;
}

/** Colors a Tag can take; each kit maps them onto its library's own palette. */
export const TONES = ["gray", "blue", "green", "orange", "red"] as const;
export type Tone = (typeof TONES)[number];

/** Wraps the whole workspace: the library's theme / config provider, if it has one, else a plain wrapper. */
export interface KitRootSlots {
  default: () => unknown;
}

export interface KitButtonProps {
  /** primary: the page's main action; secondary: default; ghost: low-emphasis (text-only); danger: destructive. */
  variant?: "primary" | "secondary" | "ghost" | "danger";
  disabled?: boolean;
  /** For an icon-only button (e.g. "Previous month"). */
  ariaLabel?: string;
}
export interface KitButtonEmits {
  click: [];
}
export interface KitButtonSlots {
  default: () => unknown;
}

export interface KitTextInputProps {
  modelValue: string;
  ariaLabel: string;
  placeholder?: string;
}
export interface KitTextInputEmits {
  "update:modelValue": [value: string];
  /** Enter was pressed. */
  "submit": [];
}

export interface KitTextareaProps {
  modelValue: string;
  ariaLabel: string;
  placeholder?: string;
}
export interface KitTextareaEmits {
  "update:modelValue": [value: string];
}

export interface KitSelectProps {
  modelValue: string;
  options: KitOption[];
  ariaLabel: string;
}
export interface KitSelectEmits {
  "update:modelValue": [value: string];
}

/** A boolean toggle without a visible label (the row it sits in is the label). */
export interface KitCheckboxProps {
  modelValue: boolean;
  ariaLabel: string;
}
export interface KitCheckboxEmits {
  "update:modelValue": [value: boolean];
}

/** A calendar date, as `YYYY-MM-DD`, or "" for none. */
export interface KitDateInputProps {
  modelValue: string;
  ariaLabel: string;
}
export interface KitDateInputEmits {
  "update:modelValue": [value: string];
}

/** A small colored label (status, priority). */
export interface KitTagProps {
  tone: Tone;
}
export interface KitTagSlots {
  default: () => unknown;
}

/**
 * Switches between views. Each item is shown with its label as its text and selects it on click;
 * the selected one is marked (`aria-selected` where the library renders tabs).
 */
export interface KitTabsProps {
  modelValue: string;
  items: KitOption[];
  ariaLabel: string;
}
export interface KitTabsEmits {
  "update:modelValue": [value: string];
}

/** A raised surface (a board card). */
export interface KitCardSlots {
  default: () => unknown;
}

/**
 * A modal dialog with `role="dialog"`, showing `title`. Escape, the backdrop and the library's own
 * close control emit `update:open` with false; the content is only rendered while open.
 */
export interface KitDialogProps {
  open: boolean;
  title: string;
}
export interface KitDialogEmits {
  "update:open": [value: boolean];
}
export interface KitDialogSlots {
  default: () => unknown;
  footer: () => unknown;
}

/** How far along something is, 0–100. */
export interface KitProgressProps {
  value: number;
  ariaLabel: string;
}

/** Every primitive, by the name the workspace uses. */
export interface Kit {
  Root: Component;
  Button: Component;
  TextInput: Component;
  Textarea: Component;
  Select: Component;
  Checkbox: Component;
  DateInput: Component;
  Tag: Component;
  Tabs: Component;
  Card: Component;
  Dialog: Component;
  Progress: Component;
}

export const KIT_PARTS = [
  "Root",
  "Button",
  "TextInput",
  "Textarea",
  "Select",
  "Checkbox",
  "DateInput",
  "Tag",
  "Tabs",
  "Card",
  "Dialog",
  "Progress",
] as const satisfies readonly (keyof Kit)[];

/** A library's kit: every part of the contract, no more. */
export const defineKit = (kit: Kit): Kit => kit;
