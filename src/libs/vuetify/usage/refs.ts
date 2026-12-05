import type { License, ComponentRef, UsageRefs } from "../../../code/refs";

const source = (path: string) =>
  `https://github.com/vuetifyjs/vuetify/blob/v{version}/packages/vuetify/src/components/${path}`;

const VBtn: ComponentRef = {
  name: "VBtn",
  docs: "https://vuetifyjs.com/en/components/buttons/",
  source: source("VBtn/VBtn.tsx"),
};
const VCard: ComponentRef = {
  name: "VCard",
  docs: "https://vuetifyjs.com/en/components/cards/",
  source: source("VCard/VCard.tsx"),
};
const VCardActions: ComponentRef = {
  name: "VCardActions",
  docs: "https://vuetifyjs.com/en/api/v-card-actions/",
  source: source("VCard/VCardActions.tsx"),
};
const VCardText: ComponentRef = {
  name: "VCardText",
  docs: "https://vuetifyjs.com/en/api/v-card-text/",
  source: source("VCard/VCardText.tsx"),
};
const VChip: ComponentRef = {
  name: "VChip",
  docs: "https://vuetifyjs.com/en/components/chips/",
  source: source("VChip/VChip.tsx"),
};
const VTextField: ComponentRef = {
  name: "VTextField",
  docs: "https://vuetifyjs.com/en/components/text-fields/",
  source: source("VTextField/VTextField.tsx"),
};

export const refs: UsageRefs = {
  Button: [VBtn],
  TextInput: [VTextField],
  Textarea: [
    {
      name: "VTextarea",
      docs: "https://vuetifyjs.com/en/components/textareas/",
      source: source("VTextarea/VTextarea.tsx"),
    },
  ],
  Select: [
    { name: "VSelect", docs: "https://vuetifyjs.com/en/components/selects/", source: source("VSelect/VSelect.tsx") },
  ],
  Checkbox: [
    {
      name: "VCheckbox",
      docs: "https://vuetifyjs.com/en/components/checkboxes/",
      source: source("VCheckbox/VCheckbox.tsx"),
    },
  ],
  DateInput: [
    {
      name: "VDateInput",
      docs: "https://vuetifyjs.com/en/components/date-inputs/",
      source: source("VDateInput/VDateInput.tsx"),
    },
  ],
  Tag: [VChip],
  Tabs: [
    { name: "VTabs", docs: "https://vuetifyjs.com/en/components/tabs/", source: source("VTabs/VTabs.tsx") },
    { name: "VTab", docs: "https://vuetifyjs.com/en/api/v-tab/", source: source("VTabs/VTab.tsx") },
  ],
  Card: [VCard, VCardActions, VChip],
  Dialog: [
    VBtn,
    { name: "VDialog", docs: "https://vuetifyjs.com/en/components/dialogs/", source: source("VDialog/VDialog.tsx") },
    VCard,
    VCardText,
    VTextField,
    VCardActions,
  ],
  Progress: [
    {
      name: "VProgressLinear",
      docs: "https://vuetifyjs.com/en/components/progress-linear/",
      source: source("VProgressLinear/VProgressLinear.tsx"),
    },
    VBtn,
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2016-now Vuetify, LLC",
  url: "https://github.com/vuetifyjs/vuetify/blob/v{version}/packages/vuetify/LICENSE.md",
};
