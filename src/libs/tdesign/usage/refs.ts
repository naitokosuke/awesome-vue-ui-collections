import type { License, ComponentRef, UsageRefs } from "../../../code/refs";

const docs = (page: string) => `https://tdesign.tencent.com/vue-next/components/${page}`;
const source = (path: string) =>
  `https://github.com/Tencent/tdesign-vue-next/blob/tdesign-vue-next@{version}/packages/components/${path}`;

const TSpace: ComponentRef = { name: "TSpace", docs: docs("space"), source: source("space/space.tsx") };
const TButton: ComponentRef = { name: "TButton", docs: docs("button"), source: source("button/button.tsx") };
const TTag: ComponentRef = { name: "TTag", docs: docs("tag"), source: source("tag/tag.tsx") };
const TInput: ComponentRef = { name: "TInput", docs: docs("input"), source: source("input/input.tsx") };

export const refs: UsageRefs = {
  Button: [TSpace, TButton],
  TextInput: [TInput],
  Textarea: [{ name: "TTextarea", docs: docs("textarea"), source: source("textarea/textarea.tsx") }],
  Select: [
    { name: "TSelect", docs: docs("select"), source: source("select/select.tsx") },
    { name: "TOption", docs: docs("select"), source: source("select/option.tsx") },
  ],
  Checkbox: [{ name: "TCheckbox", docs: docs("checkbox"), source: source("checkbox/checkbox.tsx") }],
  DateInput: [{ name: "TDatePicker", docs: docs("date-picker"), source: source("date-picker/DatePicker.tsx") }],
  Tag: [TSpace, TTag],
  Tabs: [
    { name: "TTabs", docs: docs("tabs"), source: source("tabs/tabs.tsx") },
    { name: "TTabPanel", docs: docs("tabs"), source: source("tabs/tab-panel.tsx") },
  ],
  Card: [TSpace, { name: "TCard", docs: docs("card"), source: source("card/card.tsx") }, TTag],
  Dialog: [TButton, { name: "TDialog", docs: docs("dialog"), source: source("dialog/dialog.tsx") }, TInput],
  Progress: [TSpace, { name: "TProgress", docs: docs("progress"), source: source("progress/progress.tsx") }, TButton],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2021-present TDesign",
  url: "https://github.com/Tencent/tdesign-vue-next/blob/tdesign-vue-next@{version}/LICENSE",
};
