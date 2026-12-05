import type { License, UsageRefs } from "../../../code/refs";

const ref = (name: string, page: string, file: string) => ({
  name,
  docs: `https://ui.nuxt.com/docs/components/${page}`,
  source: `https://github.com/nuxt/ui/blob/v{version}/src/runtime/components/${file}.vue`,
});

const button = ref("UButton", "button", "Button");
const input = ref("UInput", "input", "Input");
const badge = ref("UBadge", "badge", "Badge");

export const refs: UsageRefs = {
  Button: [button],
  TextInput: [input],
  Textarea: [ref("UTextarea", "textarea", "Textarea")],
  Select: [ref("USelect", "select", "Select")],
  Checkbox: [ref("UCheckbox", "checkbox", "Checkbox")],
  DateInput: [ref("UInputDate", "input-date", "InputDate")],
  Tag: [badge],
  Tabs: [ref("UTabs", "tabs", "Tabs")],
  Card: [ref("UCard", "card", "Card"), badge],
  Dialog: [ref("UModal", "modal", "Modal"), button, input],
  Progress: [ref("UProgress", "progress", "Progress"), button],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2023 Nuxt",
  url: "https://github.com/nuxt/ui/blob/v{version}/LICENSE.md",
};
