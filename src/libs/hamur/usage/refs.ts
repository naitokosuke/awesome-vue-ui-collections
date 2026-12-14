import type { License, UsageRefs } from "../../refs";

/** Every part of a component is in its directory's index.ts. */
const ref = (component: string, part: string | null, page: string, dir = page) => ({
  name: part ? `${component}.${part}` : component,
  docs: `https://hamur.dev/docs/${page}?framework=vue`,
  source: `https://github.com/productdevbook/hamur/blob/ui-v{version}/packages/ui-vue/src/${dir}/index.ts`,
});

const parts = (component: string, page: string, names: string[], dir = page) =>
  names.map((part) => ref(component, part, page, dir));

export const refs: UsageRefs = {
  Button: [ref("Button", null, "button")],
  TextInput: parts("Field", "field", ["Root", "Control"]),
  Textarea: [ref("Field", "Root", "field"), ref("TextareaAutosize", null, "textarea-autosize")],
  Select: parts("Select", "select", [
    "Root",
    "Trigger",
    "Value",
    "Icon",
    "Portal",
    "Positioner",
    "Popup",
    "List",
    "Item",
    "ItemText",
  ]),
  Checkbox: parts("Checkbox", "checkbox", ["Root", "Indicator"]),
  DateInput: [
    ...parts("DatePicker", "date-picker", [
      "Root",
      "Control",
      "Input",
      "Segment",
      "Trigger",
      "Portal",
      "Positioner",
      "Popup",
      "Calendar",
    ]),
    ...parts("Calendar", "calendar", [
      "PrevButton",
      "Heading",
      "NextButton",
      "Grid",
      "GridHeader",
      "GridRow",
      "HeaderCell",
      "GridBody",
      "Cell",
      "Day",
    ]),
  ],
  Tabs: parts("Tabs", "tabs", ["Root", "List", "Tab"]),
  Dialog: parts("Dialog", "dialog", ["Root", "Trigger", "Portal", "Backdrop", "Popup", "Title", "Close"]),
  Progress: parts("Progress", "progress", ["Root", "Track", "Indicator"]),
};

/** Its license, shown with every implementation file: Base UI's notice, which it keeps, and its own. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2019 Material-UI SAS; Copyright (c) 2026 productdevbook",
  url: "https://github.com/productdevbook/hamur/blob/ui-v{version}/packages/ui-vue/LICENSE",
};
