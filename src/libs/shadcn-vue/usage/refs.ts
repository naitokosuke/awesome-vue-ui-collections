import type { License, UsageRefs } from "../../../code/refs";

const docs = (name: string) => `https://www.shadcn-vue.com/docs/components/${name}`;
// The copy in this repository is what runs.
const source = (path: string) =>
  `https://github.com/naitokosuke/awesome-vue-ui-collections/blob/main/src/libs/shadcn-vue/ui/${path}`;

const button = { name: "Button", docs: docs("button"), source: source("button/Button.vue") };
const input = { name: "Input", docs: docs("input"), source: source("input/Input.vue") };
const badge = { name: "Badge", docs: docs("badge"), source: source("badge/Badge.vue") };

export const refs: UsageRefs = {
  Button: [button],
  TextInput: [input],
  Textarea: [{ name: "Textarea", docs: docs("textarea"), source: source("textarea/Textarea.vue") }],
  Select: [
    { name: "Select", docs: docs("select"), source: source("select/Select.vue") },
    { name: "SelectTrigger", docs: docs("select"), source: source("select/SelectTrigger.vue") },
    { name: "SelectValue", docs: docs("select"), source: source("select/SelectValue.vue") },
    { name: "SelectContent", docs: docs("select"), source: source("select/SelectContent.vue") },
    { name: "SelectItem", docs: docs("select"), source: source("select/SelectItem.vue") },
  ],
  Checkbox: [
    { name: "Label", docs: docs("label"), source: source("label/Label.vue") },
    { name: "Checkbox", docs: docs("checkbox"), source: source("checkbox/Checkbox.vue") },
  ],
  DateInput: [input],
  Tag: [badge],
  Tabs: [
    { name: "Tabs", docs: docs("tabs"), source: source("tabs/Tabs.vue") },
    { name: "TabsList", docs: docs("tabs"), source: source("tabs/TabsList.vue") },
    { name: "TabsTrigger", docs: docs("tabs"), source: source("tabs/TabsTrigger.vue") },
  ],
  Card: [
    { name: "Card", docs: docs("card"), source: source("card/Card.vue") },
    { name: "CardHeader", docs: docs("card"), source: source("card/CardHeader.vue") },
    { name: "CardTitle", docs: docs("card"), source: source("card/CardTitle.vue") },
    { name: "CardDescription", docs: docs("card"), source: source("card/CardDescription.vue") },
    { name: "CardContent", docs: docs("card"), source: source("card/CardContent.vue") },
    badge,
  ],
  Dialog: [
    { name: "Dialog", docs: docs("dialog"), source: source("dialog/Dialog.vue") },
    { name: "DialogTrigger", docs: docs("dialog"), source: source("dialog/DialogTrigger.vue") },
    button,
    { name: "DialogContent", docs: docs("dialog"), source: source("dialog/DialogContent.vue") },
    { name: "DialogHeader", docs: docs("dialog"), source: source("dialog/DialogHeader.vue") },
    { name: "DialogTitle", docs: docs("dialog"), source: source("dialog/DialogTitle.vue") },
    input,
    { name: "DialogFooter", docs: docs("dialog"), source: source("dialog/DialogFooter.vue") },
    { name: "DialogClose", docs: docs("dialog"), source: source("dialog/DialogClose.vue") },
  ],
  Progress: [{ name: "Progress", docs: docs("progress"), source: source("progress/Progress.vue") }, button],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2023 unovue",
  url: "https://github.com/unovue/shadcn-vue/blob/dev/LICENSE",
};
