import type { License, ComponentRef, UsageRefs } from "../../../code/refs";

const docs = (page: string) => `https://arco.design/vue/en-US/component/${page}`;
const source = (path: string) =>
  `https://github.com/arco-design/arco-design-vue/blob/{version}/packages/web-vue/components/${path}`;

const ASpace: ComponentRef = { name: "ASpace", docs: docs("space"), source: source("space/space.tsx") };
const AButton: ComponentRef = { name: "AButton", docs: docs("button"), source: source("button/button.vue") };
const ATag: ComponentRef = { name: "ATag", docs: docs("tag"), source: source("tag/tag.vue") };
const AInput: ComponentRef = { name: "AInput", docs: docs("input"), source: source("input/input.tsx") };

export const refs: UsageRefs = {
  Button: [ASpace, AButton],
  TextInput: [AInput],
  Textarea: [{ name: "ATextarea", docs: docs("textarea"), source: source("textarea/textarea.vue") }],
  Select: [
    { name: "ASelect", docs: docs("select"), source: source("select/select.tsx") },
    { name: "AOption", docs: docs("select"), source: source("select/option.vue") },
  ],
  Checkbox: [{ name: "ACheckbox", docs: docs("checkbox"), source: source("checkbox/checkbox.tsx") }],
  DateInput: [
    { name: "ADatePicker", docs: docs("date-picker"), source: source("date-picker/pickers/date-picker.tsx") },
  ],
  Tag: [ASpace, ATag],
  Tabs: [
    { name: "ATabs", docs: docs("tabs"), source: source("tabs/tabs.tsx") },
    { name: "ATabPane", docs: docs("tabs"), source: source("tabs/tab-pane.vue") },
  ],
  Card: [ASpace, { name: "ACard", docs: docs("card"), source: source("card/card.tsx") }, ATag],
  Dialog: [AButton, { name: "AModal", docs: docs("modal"), source: source("modal/modal.vue") }, AInput],
  Progress: [ASpace, { name: "AProgress", docs: docs("progress"), source: source("progress/progress.vue") }, AButton],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2021 Bytedance, Inc. and its affiliates.",
  url: "https://github.com/arco-design/arco-design-vue/blob/{version}/LICENSE",
};
