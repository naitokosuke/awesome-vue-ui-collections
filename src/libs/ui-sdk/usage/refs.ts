import type { License, UsageRefs } from "../../../code/refs";

const docs = (page: string) => `https://ui-sdk.dev/docs/vue/components/${page}`;
const source = (file: string) =>
  `https://github.com/vercel-labs/ui/blob/@ui-sdk/vue@{version}/packages/vue/src/${file}`;

const button = { name: "Button", docs: docs("button"), source: source("button.ts") };
const input = { name: "Input", docs: docs("input"), source: source("input.ts") };

export const refs: UsageRefs = {
  Button: [button],
  TextInput: [input],
  Textarea: [{ name: "Textarea", docs: docs("textarea"), source: source("textarea.ts") }],
  Select: [
    { name: "Select", docs: docs("select"), source: source("select.ts") },
    { name: "SelectTrigger", docs: docs("select"), source: source("select.ts") },
    { name: "SelectValue", docs: docs("select"), source: source("select.ts") },
    { name: "SelectContent", docs: docs("select"), source: source("select.ts") },
    { name: "SelectItem", docs: docs("select"), source: source("select.ts") },
  ],
  Checkbox: [
    { name: "Checkbox", docs: docs("checkbox"), source: source("checkbox.ts") },
    { name: "CheckboxIndicator", docs: docs("checkbox"), source: source("checkbox.ts") },
  ],
  DateInput: [
    { name: "DatePicker", docs: docs("date-picker"), source: source("date-picker.ts") },
    { name: "DatePickerInput", docs: docs("date-picker"), source: source("date-picker.ts") },
    { name: "DatePickerTrigger", docs: docs("date-picker"), source: source("date-picker.ts") },
    { name: "DatePickerContent", docs: docs("date-picker"), source: source("date-picker.ts") },
  ],
  Tabs: [
    { name: "Tabs", docs: docs("tabs"), source: source("tabs.ts") },
    { name: "TabsList", docs: docs("tabs"), source: source("tabs.ts") },
    { name: "TabsTab", docs: docs("tabs"), source: source("tabs.ts") },
  ],
  Dialog: [
    { name: "Dialog", docs: docs("dialog"), source: source("dialog-parts.ts") },
    { name: "DialogTrigger", docs: docs("dialog"), source: source("dialog-parts.ts") },
    { name: "DialogBackdrop", docs: docs("dialog"), source: source("dialog-parts.ts") },
    { name: "DialogContent", docs: docs("dialog"), source: source("dialog-parts.ts") },
    { name: "DialogTitle", docs: docs("dialog"), source: source("dialog-parts.ts") },
    input,
    { name: "DialogClose", docs: docs("dialog"), source: source("dialog-parts.ts") },
  ],
  Progress: [
    { name: "Progress", docs: docs("progress"), source: source("progress.ts") },
    { name: "ProgressTrack", docs: docs("progress"), source: source("progress.ts") },
    { name: "ProgressIndicator", docs: docs("progress"), source: source("progress.ts") },
    button,
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "Apache-2.0",
  copyright: "Copyright 2026 Vercel, Inc.",
  url: "https://github.com/vercel-labs/ui/blob/@ui-sdk/vue@{version}/LICENSE",
};
