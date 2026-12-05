import type { License, ComponentRef, UsageRefs } from "../../../code/refs";

const docs = (page: string) => `https://www.naiveui.com/en-US/components/${page}`;
const source = (path: string) => `https://github.com/tusen-ai/naive-ui/blob/v{version}/src/${path}`;

const NSpace: ComponentRef = { name: "NSpace", docs: docs("space"), source: source("space/src/Space.tsx") };
const NButton: ComponentRef = { name: "NButton", docs: docs("button"), source: source("button/src/Button.tsx") };
const NTag: ComponentRef = { name: "NTag", docs: docs("tag"), source: source("tag/src/Tag.tsx") };
const NInput: ComponentRef = { name: "NInput", docs: docs("input"), source: source("input/src/Input.tsx") };

export const refs: UsageRefs = {
  Button: [NSpace, NButton],
  TextInput: [NInput],
  Textarea: [NInput],
  Select: [{ name: "NSelect", docs: docs("select"), source: source("select/src/Select.tsx") }],
  Checkbox: [{ name: "NCheckbox", docs: docs("checkbox"), source: source("checkbox/src/Checkbox.tsx") }],
  DateInput: [{ name: "NDatePicker", docs: docs("date-picker"), source: source("date-picker/src/DatePicker.tsx") }],
  Tag: [NSpace, NTag],
  Tabs: [
    { name: "NTabs", docs: docs("tabs"), source: source("tabs/src/Tabs.tsx") },
    { name: "NTab", docs: docs("tabs"), source: source("tabs/src/Tab.tsx") },
  ],
  Card: [
    { name: "NFlex", docs: docs("flex"), source: source("flex/src/Flex.tsx") },
    { name: "NCard", docs: docs("card"), source: source("card/src/Card.tsx") },
    NTag,
  ],
  Dialog: [NButton, { name: "NModal", docs: docs("modal"), source: source("modal/src/Modal.tsx") }, NInput],
  Progress: [
    { name: "NProgress", docs: docs("progress"), source: source("progress/src/Progress.tsx") },
    NSpace,
    NButton,
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2021 TuSimple",
  url: "https://github.com/tusen-ai/naive-ui/blob/v{version}/LICENSE",
};
