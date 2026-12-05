import type { License, UsageRefs } from "../../../code/refs";

const ref = (group: string, page: string, part: string, anchor = part.toLowerCase()) => ({
  name: `${group}${part}`,
  docs: `https://reka-ui.com/docs/components/${page}#${anchor}`,
  source: `https://github.com/unovue/reka-ui/blob/v{version}/packages/core/src/${group}/${group}${part}.vue`,
});

export const refs: UsageRefs = {
  Select: [
    ref("Select", "select", "Root"),
    ref("Select", "select", "Trigger"),
    ref("Select", "select", "Value"),
    ref("Select", "select", "Icon"),
    ref("Select", "select", "Portal"),
    ref("Select", "select", "Content"),
    ref("Select", "select", "Viewport"),
    ref("Select", "select", "Item"),
    ref("Select", "select", "ItemText"),
  ],
  Checkbox: [ref("Checkbox", "checkbox", "Root"), ref("Checkbox", "checkbox", "Indicator")],
  DateInput: [
    ref("DatePicker", "date-picker", "Root"),
    ref("DatePicker", "date-picker", "Field"),
    ref("DatePicker", "date-picker", "Input"),
    ref("DatePicker", "date-picker", "Trigger"),
    ref("DatePicker", "date-picker", "Content"),
    ref("DatePicker", "date-picker", "Calendar"),
    ref("DatePicker", "date-picker", "Header"),
    ref("DatePicker", "date-picker", "Prev", "prev-button"),
    ref("DatePicker", "date-picker", "Heading"),
    ref("DatePicker", "date-picker", "Next", "next-button"),
    ref("DatePicker", "date-picker", "Grid"),
    ref("DatePicker", "date-picker", "GridHead", "grid-head"),
    ref("DatePicker", "date-picker", "GridRow", "grid-row"),
    ref("DatePicker", "date-picker", "HeadCell", "head-cell"),
    ref("DatePicker", "date-picker", "GridBody", "grid-body"),
    ref("DatePicker", "date-picker", "Cell"),
    ref("DatePicker", "date-picker", "CellTrigger", "cell-trigger"),
  ],
  Tabs: [ref("Tabs", "tabs", "Root"), ref("Tabs", "tabs", "List"), ref("Tabs", "tabs", "Trigger")],
  Dialog: [
    ref("Dialog", "dialog", "Root"),
    ref("Dialog", "dialog", "Trigger"),
    ref("Dialog", "dialog", "Portal"),
    ref("Dialog", "dialog", "Overlay"),
    ref("Dialog", "dialog", "Content"),
    ref("Dialog", "dialog", "Title"),
    ref("Dialog", "dialog", "Close"),
  ],
  Progress: [ref("Progress", "progress", "Root"), ref("Progress", "progress", "Indicator")],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2023 UnoVue",
  url: "https://github.com/unovue/reka-ui/blob/v{version}/LICENSE",
};
