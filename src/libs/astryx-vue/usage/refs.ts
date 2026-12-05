import type { License, UsageRefs } from "../../../code/refs";

const ref = (name: string, page: string, file: string) => ({
  name,
  docs: `https://astryx-vue.pages.dev/en/components/${page}`,
  source: `https://github.com/astryx-vue/astryx-vue/blob/@astryx-vue/core@{version}/packages/core/src/${file}.vue`,
});

const button = ref("Button", "button", "Button/Button");
const hStack = ref("HStack", "h-stack", "Stack/HStack");
const badge = ref("Badge", "badge", "Badge/Badge");
const textInput = ref("TextInput", "text-input", "TextInput/TextInput");

export const refs: UsageRefs = {
  Button: [button, hStack],
  TextInput: [textInput],
  Textarea: [ref("TextArea", "text-area", "TextArea/TextArea")],
  Select: [ref("Selector", "selector", "Selector/Selector")],
  Checkbox: [ref("CheckboxInput", "checkbox-input", "CheckboxInput/CheckboxInput")],
  DateInput: [ref("DateInput", "date-input", "DateInput/DateInput")],
  Tag: [badge, hStack],
  Tabs: [ref("Tab", "tab-list", "TabList/Tab"), ref("TabList", "tab-list", "TabList/TabList")],
  Card: [
    badge,
    ref("Card", "card", "Card/Card"),
    ref("Heading", "heading", "Heading/Heading"),
    hStack,
    ref("VStack", "v-stack", "Stack/VStack"),
    ref("Text", "text", "Text/Text"),
  ],
  Dialog: [
    button,
    ref("Dialog", "dialog", "Dialog/Dialog"),
    ref("DialogHeader", "dialog-header", "Dialog/DialogHeader"),
    hStack,
    ref("VStack", "v-stack", "Stack/VStack"),
    textInput,
  ],
  Progress: [button, ref("ProgressBar", "progress-bar", "ProgressBar/ProgressBar"), hStack],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2026 astryx-vue contributors",
  url: "https://github.com/astryx-vue/astryx-vue/blob/@astryx-vue/core@{version}/LICENSE",
};
