import type { License, UsageRefs } from "../../../code/refs";

const ref = (name: string, page: string, file: string, dir = page) => ({
  name,
  docs: `https://ark-ui.com/docs/components/${page}`,
  source: `https://github.com/chakra-ui/ark/blob/@ark-ui/vue@{version}/packages/vue/src/components/${dir}/${file}.vue`,
});

const fieldRoot = ref("Field.Root", "field", "field-root");
const fieldInput = ref("Field.Input", "field", "field-input");

export const refs: UsageRefs = {
  TextInput: [fieldRoot, fieldInput],
  Textarea: [fieldRoot, ref("Field.Textarea", "field", "field-textarea")],
  Select: [
    ref("Select.Root", "select", "select-root"),
    ref("Select.Control", "select", "select-control"),
    ref("Select.Trigger", "select", "select-trigger"),
    ref("Select.ValueText", "select", "select-value-text"),
    ref("Select.Indicator", "select", "select-indicator"),
    ref("Select.Positioner", "select", "select-positioner"),
    ref("Select.Content", "select", "select-content"),
    ref("Select.Item", "select", "select-item"),
    ref("Select.ItemText", "select", "select-item-text"),
  ],
  Checkbox: [
    ref("Checkbox.Root", "checkbox", "checkbox-root"),
    ref("Checkbox.Control", "checkbox", "checkbox-control"),
    ref("Checkbox.Indicator", "checkbox", "checkbox-indicator"),
    ref("Checkbox.Label", "checkbox", "checkbox-label"),
    ref("Checkbox.HiddenInput", "checkbox", "checkbox-hidden-input"),
  ],
  DateInput: [
    ref("DatePicker.Root", "date-picker", "date-picker-root"),
    ref("DatePicker.Control", "date-picker", "date-picker-control"),
    ref("DatePicker.Input", "date-picker", "date-picker-input"),
    ref("DatePicker.Trigger", "date-picker", "date-picker-trigger"),
    ref("DatePicker.Positioner", "date-picker", "date-picker-positioner"),
    ref("DatePicker.Content", "date-picker", "date-picker-content"),
    ref("DatePicker.View", "date-picker", "date-picker-view"),
    ref("DatePicker.Context", "date-picker", "date-picker-context"),
    ref("DatePicker.ViewControl", "date-picker", "date-picker-view-control"),
    ref("DatePicker.PrevTrigger", "date-picker", "date-picker-prev-trigger"),
    ref("DatePicker.RangeText", "date-picker", "date-picker-range-text"),
    ref("DatePicker.NextTrigger", "date-picker", "date-picker-next-trigger"),
    ref("DatePicker.Table", "date-picker", "date-picker-table"),
    ref("DatePicker.TableHead", "date-picker", "date-picker-table-head"),
    ref("DatePicker.TableRow", "date-picker", "date-picker-table-row"),
    ref("DatePicker.TableHeader", "date-picker", "date-picker-table-header"),
    ref("DatePicker.TableBody", "date-picker", "date-picker-table-body"),
    ref("DatePicker.TableCell", "date-picker", "date-picker-table-cell"),
    ref("DatePicker.TableCellTrigger", "date-picker", "date-picker-table-cell-trigger"),
  ],
  Tabs: [
    ref("Tabs.Root", "tabs", "tabs-root"),
    ref("Tabs.List", "tabs", "tab-list"),
    ref("Tabs.Trigger", "tabs", "tab-trigger"),
  ],
  Dialog: [
    ref("Dialog.Root", "dialog", "dialog-root"),
    ref("Dialog.Trigger", "dialog", "dialog-trigger"),
    ref("Dialog.Backdrop", "dialog", "dialog-backdrop"),
    ref("Dialog.Positioner", "dialog", "dialog-positioner"),
    ref("Dialog.Content", "dialog", "dialog-content"),
    ref("Dialog.Title", "dialog", "dialog-title"),
    fieldRoot,
    fieldInput,
    ref("Dialog.CloseTrigger", "dialog", "dialog-close-trigger"),
  ],
  Progress: [
    ref("Progress.Root", "progress-linear", "progress-root", "progress"),
    ref("Progress.Track", "progress-linear", "progress-track", "progress"),
    ref("Progress.Range", "progress-linear", "progress-range", "progress"),
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2024 Chakra Systems Inc.",
  url: "https://github.com/chakra-ui/ark/blob/@ark-ui/vue@{version}/LICENSE",
};
