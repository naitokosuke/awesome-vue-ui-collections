import type { License, ComponentRef, UsageRefs } from "../../../code/refs";

const docs = (page: string) => `https://element-plus.org/en-US/component/${page}.html`;
const source = (path: string) =>
  `https://github.com/element-plus/element-plus/blob/{version}/packages/components/${path}`;

const ElSpace: ComponentRef = { name: "ElSpace", docs: docs("space"), source: source("space/src/space.ts") };
const ElButton: ComponentRef = { name: "ElButton", docs: docs("button"), source: source("button/src/button.vue") };
const ElTag: ComponentRef = { name: "ElTag", docs: docs("tag"), source: source("tag/src/tag.vue") };
const ElInput: ComponentRef = { name: "ElInput", docs: docs("input"), source: source("input/src/input.vue") };

export const refs: UsageRefs = {
  Button: [ElSpace, ElButton],
  TextInput: [ElInput],
  Textarea: [ElInput],
  Select: [
    { name: "ElSelect", docs: docs("select"), source: source("select/src/select.vue") },
    { name: "ElOption", docs: docs("select"), source: source("select/src/option.vue") },
  ],
  Checkbox: [{ name: "ElCheckbox", docs: docs("checkbox"), source: source("checkbox/src/checkbox.vue") }],
  DateInput: [{ name: "ElDatePicker", docs: docs("date-picker"), source: source("date-picker/src/date-picker.tsx") }],
  Tag: [ElSpace, ElTag],
  Tabs: [
    { name: "ElTabs", docs: docs("tabs"), source: source("tabs/src/tabs.tsx") },
    { name: "ElTabPane", docs: docs("tabs"), source: source("tabs/src/tab-pane.vue") },
  ],
  Card: [ElSpace, { name: "ElCard", docs: docs("card"), source: source("card/src/card.vue") }, ElTag],
  Dialog: [ElButton, { name: "ElDialog", docs: docs("dialog"), source: source("dialog/src/dialog.vue") }, ElInput],
  Progress: [
    { name: "ElProgress", docs: docs("progress"), source: source("progress/src/progress.vue") },
    ElSpace,
    ElButton,
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2020-PRESENT Element Plus",
  url: "https://github.com/element-plus/element-plus/blob/{version}/LICENSE",
};
