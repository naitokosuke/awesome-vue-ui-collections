import type { License, UsageRefs } from "../../../code/refs";

const ref = (name: string, page: string, file: string) => ({
  name,
  docs: `https://bootstrap-vue-next.github.io/bootstrap-vue-next/docs/components/${page}`,
  source: `https://github.com/bootstrap-vue-next/bootstrap-vue-next/blob/bootstrapvuenext-v{version}/packages/bootstrap-vue-next/src/components/${file}.vue`,
});

const button = ref("BButton", "button", "BButton/BButton");
const input = ref("BFormInput", "form-input", "BFormInput/BFormInput");
const badge = ref("BBadge", "badge", "BBadge/BBadge");

export const refs: UsageRefs = {
  Button: [button],
  TextInput: [input],
  Textarea: [ref("BFormTextarea", "form-textarea", "BFormTextarea/BFormTextarea")],
  Select: [ref("BFormSelect", "form-select", "BFormSelect/BFormSelect")],
  Checkbox: [ref("BFormCheckbox", "form-checkbox", "BFormCheckbox/BFormCheckbox")],
  DateInput: [input],
  Tag: [badge],
  Tabs: [ref("BTab", "tabs", "BTabs/BTab"), ref("BTabs", "tabs", "BTabs/BTabs")],
  Card: [badge, ref("BCard", "card", "BCard/BCard"), ref("BCardText", "card", "BCard/BCardText")],
  Dialog: [button, input, ref("BModal", "modal", "BModal/BModal")],
  Progress: [button, ref("BProgress", "progress", "BProgress/BProgress")],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) BootstrapVueNext",
  url: "https://github.com/bootstrap-vue-next/bootstrap-vue-next/blob/bootstrapvuenext-v{version}/LICENSE",
};
