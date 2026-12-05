import type { License, UsageRefs } from "../../../code/refs";

const docs = (name: string) => `https://volt.primevue.org/${name}`;
// The copy in this repository is what runs.
const source = (path: string) =>
  `https://github.com/naitokosuke/awesome-vue-ui-collections/blob/main/src/libs/volt/ui/${path}`;

const button = { name: "Button", docs: docs("button"), source: source("Button.vue") };
const secondaryButton = { name: "SecondaryButton", docs: docs("button"), source: source("SecondaryButton.vue") };
const inputText = { name: "InputText", docs: docs("inputtext"), source: source("InputText.vue") };
const tag = { name: "Tag", docs: docs("tag"), source: source("Tag.vue") };

export const refs: UsageRefs = {
  Button: [button, secondaryButton, { name: "DangerButton", docs: docs("button"), source: source("DangerButton.vue") }],
  TextInput: [inputText],
  Textarea: [{ name: "Textarea", docs: docs("textarea"), source: source("Textarea.vue") }],
  Select: [{ name: "Select", docs: docs("select"), source: source("Select.vue") }],
  Checkbox: [{ name: "Checkbox", docs: docs("checkbox"), source: source("Checkbox.vue") }],
  Tag: [tag],
  Tabs: [
    { name: "Tabs", docs: docs("tabs"), source: source("Tabs.vue") },
    { name: "TabList", docs: docs("tabs"), source: source("TabList.vue") },
    { name: "Tab", docs: docs("tabs"), source: source("Tab.vue") },
  ],
  Card: [{ name: "Card", docs: docs("card"), source: source("Card.vue") }, tag],
  Dialog: [button, { name: "Dialog", docs: docs("dialog"), source: source("Dialog.vue") }, inputText],
  Progress: [
    { name: "ProgressBar", docs: docs("progressbar"), source: source("ProgressBar.vue") },
    secondaryButton,
    button,
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2018-2025 PrimeTek",
  url: "https://github.com/primefaces/primevue/blob/master/LICENSE.md",
};
