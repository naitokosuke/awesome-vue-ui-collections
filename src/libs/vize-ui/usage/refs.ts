import type { License, UsageRefs } from "../../../code/refs";

const docs = (page: string) => `https://vizejs.dev/guide/ui/${page}/index.html`;
const source = (path: string) => `https://github.com/ubugeeei-prod/vize/blob/v{version}/npm/ui/src/${path}`;

const button = { name: "Button", docs: docs("button"), source: source("components/button/button.vue") };
const input = { name: "Input", docs: docs("input"), source: source("families/form/input/text-input.vue") };
const badge = { name: "Badge", docs: docs("badge"), source: source("families/feedback/badge/badge.vue") };
const dialog = (name: string, file: string) => ({
  name,
  docs: docs("dialog"),
  source: source(`families/overlays/dialog/${file}.vue`),
});

export const refs: UsageRefs = {
  Button: [button],
  TextInput: [input],
  Textarea: [
    { name: "Textarea", docs: docs("textarea"), source: source("families/form/textarea/textarea-control.vue") },
  ],
  Select: [
    {
      name: "NativeSelect",
      docs: docs("native-select"),
      source: source("families/selection/native-select/native-select.vue"),
    },
  ],
  Checkbox: [
    { name: "Checkbox", docs: docs("checkbox"), source: source("families/selection/checkbox/checkbox-control.vue") },
  ],
  DateInput: [
    { name: "DateField", docs: docs("date-field"), source: source("families/date-time/date-field/date-field.vue") },
  ],
  Tag: [badge],
  Tabs: [
    { name: "Tabs", docs: docs("tabs"), source: source("families/navigation/tabs/tabs-root.vue") },
    { name: "TabsList", docs: docs("tabs"), source: source("families/navigation/tabs/tabs-list.vue") },
    { name: "TabsTrigger", docs: docs("tabs"), source: source("families/navigation/tabs/tabs-trigger.vue") },
  ],
  Card: [{ name: "Card", docs: docs("card"), source: source("families/layout/card/card.vue") }, badge],
  Dialog: [
    dialog("Dialog", "dialog-root"),
    dialog("DialogTrigger", "dialog-trigger"),
    dialog("DialogPortal", "dialog-portal"),
    dialog("DialogOverlay", "dialog-overlay"),
    dialog("DialogContent", "dialog-content"),
    dialog("DialogTitle", "dialog-title"),
    input,
    dialog("DialogClose", "dialog-close"),
  ],
  Progress: [
    {
      name: "ProgressBar",
      docs: docs("progress-bar"),
      source: source("families/feedback/progress-bar/progress-bar.vue"),
    },
    button,
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2026 ubugeeei",
  url: "https://github.com/ubugeeei-prod/vize/blob/v{version}/LICENSE",
};
