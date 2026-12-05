import type { License, UsageRefs } from "../../../code/refs";

const ref = (name: string, page: string, file: string) => ({
  name,
  docs: `https://varletjs.org/#/en-US/${page}`,
  source: `https://github.com/varletjs/varlet/blob/v{version}/packages/varlet-ui/src/${file}`,
});

const space = ref("VarSpace", "space", "space/Space.tsx");
const button = ref("VarButton", "button", "button/Button.vue");
const input = ref("VarInput", "input", "input/Input.vue");
const chip = ref("VarChip", "chip", "chip/Chip.vue");

export const refs: UsageRefs = {
  Button: [space, button],
  TextInput: [input],
  Textarea: [input],
  Select: [ref("VarSelect", "select", "select/Select.vue")],
  Checkbox: [ref("VarCheckbox", "checkbox-group", "checkbox/Checkbox.vue")],
  DateInput: [ref("VarDateInput", "date-input", "date-input/DateInput.vue")],
  Tag: [space, chip],
  Tabs: [ref("VarTabs", "tabs", "tabs/Tabs.vue"), ref("VarTab", "tabs", "tab/Tab.vue")],
  Card: [space, ref("VarCard", "card", "card/Card.vue"), chip],
  Dialog: [button, ref("VarDialog", "dialog", "dialog/Dialog.vue"), input],
  Progress: [ref("VarProgress", "progress", "progress/Progress.vue"), space, button],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2024 varletjs",
  url: "https://github.com/varletjs/varlet/blob/v{version}/LICENSE",
};
