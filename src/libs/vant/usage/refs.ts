import type { License, UsageRefs } from "../../../code/refs";

const docs = (page: string) => `https://vant-ui.github.io/vant/#/en-US/${page}`;
const source = (path: string) => `https://github.com/vant-ui/vant/blob/v{version}/packages/vant/src/${path}`;

const space = { name: "VanSpace", docs: docs("space"), source: source("space/Space.tsx") };
const button = { name: "VanButton", docs: docs("button"), source: source("button/Button.tsx") };
const field = { name: "VanField", docs: docs("field"), source: source("field/Field.tsx") };
const tag = { name: "VanTag", docs: docs("tag"), source: source("tag/Tag.tsx") };
const popup = { name: "VanPopup", docs: docs("popup"), source: source("popup/Popup.tsx") };

export const refs: UsageRefs = {
  Button: [space, button],
  TextInput: [field],
  Textarea: [field],
  Select: [field, popup, { name: "VanPicker", docs: docs("picker"), source: source("picker/Picker.tsx") }],
  Checkbox: [{ name: "VanCheckbox", docs: docs("checkbox"), source: source("checkbox/Checkbox.tsx") }],
  DateInput: [
    field,
    popup,
    { name: "VanDatePicker", docs: docs("date-picker"), source: source("date-picker/DatePicker.tsx") },
  ],
  Tag: [space, tag],
  Tabs: [
    { name: "VanTabs", docs: docs("tab"), source: source("tabs/Tabs.tsx") },
    { name: "VanTab", docs: docs("tab"), source: source("tab/Tab.tsx") },
  ],
  Card: [space, { name: "VanCard", docs: docs("card"), source: source("card/Card.tsx") }, tag],
  Dialog: [button, { name: "VanDialog", docs: docs("dialog"), source: source("dialog/Dialog.tsx") }, field],
  Progress: [{ name: "VanProgress", docs: docs("progress"), source: source("progress/Progress.tsx") }, space, button],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) Youzan; Copyright (c) Chen Jiahan and other contributors",
  url: "https://github.com/vant-ui/vant/blob/v{version}/LICENSE",
};
