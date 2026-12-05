import type { License, UsageRefs } from "../../../code/refs";

const ref = (name: string, page: string, file: string) => ({
  name,
  docs: `https://oruga-ui.com/components/${page}`,
  source: `https://github.com/oruga-ui/oruga/blob/v{version}/packages/oruga/src/components/${file}.vue`,
});

const button = ref("OButton", "button", "button/Button");
const input = ref("OInput", "input", "input/Input");
const tag = ref("OTag", "tag", "tag/Tag");

export const refs: UsageRefs = {
  Button: [button],
  TextInput: [input],
  Textarea: [input],
  Select: [ref("OSelect", "select", "select/Select")],
  Checkbox: [ref("OCheckbox", "checkbox", "checkbox/Checkbox")],
  DateInput: [ref("ODatepicker", "datepicker", "datepicker/Datepicker")],
  Tag: [tag],
  Tabs: [ref("OTabItem", "tabs", "tabs/TabItem"), ref("OTabs", "tabs", "tabs/Tabs")],
  Card: [tag],
  Dialog: [button, ref("ODialog", "dialog", "dialog/Dialog"), input],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2025 Walter Tommasi",
  url: "https://github.com/oruga-ui/oruga/blob/v{version}/LICENSE",
};
