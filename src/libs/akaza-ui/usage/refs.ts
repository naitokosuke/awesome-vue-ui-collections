import type { License, UsageRefs } from "../../../code/refs";

const ref = (name: string, page: string, file: string) => ({
  name,
  docs: `https://akaza-ui.com/components/${page}`,
  source: `https://github.com/igris-labs/akaza-ui/blob/v{version}/packages/akaza-ui/src/components/${page}/${file}.vue`,
});

const button = ref("Button", "button", "Button");
const input = ref("Input", "input", "Input");

export const refs: UsageRefs = {
  Button: [button],
  TextInput: [input],
  Select: [ref("Select", "select", "Select")],
  Checkbox: [ref("Checkbox", "checkbox", "Checkbox")],
  DateInput: [input],
  Tabs: [ref("Tabs", "tabs", "Tabs")],
  Dialog: [ref("Dialog", "dialog", "Dialog"), button, input],
  Progress: [ref("Progress", "progress", "Progress"), button],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2026",
  url: "https://github.com/igris-labs/akaza-ui/blob/v{version}/LICENSE",
};
