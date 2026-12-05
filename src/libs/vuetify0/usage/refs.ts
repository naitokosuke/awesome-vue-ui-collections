import type { License, UsageRefs } from "../../../code/refs";

const docs = (page: string) => `https://0.vuetifyjs.com/components/${page}`;
const source = (path: string) => `https://github.com/vuetifyjs/0/blob/v{version}/packages/0/src/components/${path}`;

const button = { name: "Button.Root", docs: docs("actions/button"), source: source("Button/ButtonRoot.vue") };
const inputRoot = { name: "Input.Root", docs: docs("forms/input"), source: source("Input/InputRoot.vue") };
const inputControl = { name: "Input.Control", docs: docs("forms/input"), source: source("Input/InputControl.vue") };

export const refs: UsageRefs = {
  Button: [button],
  TextInput: [inputRoot, inputControl],
  Textarea: [inputRoot, inputControl],
  Select: [
    { name: "Select.Root", docs: docs("forms/select"), source: source("Select/SelectRoot.vue") },
    { name: "Select.Activator", docs: docs("forms/select"), source: source("Select/SelectActivator.vue") },
    { name: "Select.Value", docs: docs("forms/select"), source: source("Select/SelectValue.vue") },
    { name: "Select.Cue", docs: docs("forms/select"), source: source("Select/SelectCue.vue") },
    { name: "Select.Content", docs: docs("forms/select"), source: source("Select/SelectContent.vue") },
    { name: "Select.Item", docs: docs("forms/select"), source: source("Select/SelectItem.vue") },
  ],
  Checkbox: [
    { name: "Checkbox.Root", docs: docs("forms/checkbox"), source: source("Checkbox/CheckboxRoot.vue") },
    { name: "Checkbox.Indicator", docs: docs("forms/checkbox"), source: source("Checkbox/CheckboxIndicator.vue") },
  ],
  DateInput: [inputRoot, inputControl],
  Tabs: [
    { name: "Tabs.Root", docs: docs("disclosure/tabs"), source: source("Tabs/TabsRoot.vue") },
    { name: "Tabs.List", docs: docs("disclosure/tabs"), source: source("Tabs/TabsList.vue") },
    { name: "Tabs.Item", docs: docs("disclosure/tabs"), source: source("Tabs/TabsItem.vue") },
  ],
  Dialog: [
    { name: "Dialog.Root", docs: docs("disclosure/dialog"), source: source("Dialog/DialogRoot.vue") },
    { name: "Dialog.Activator", docs: docs("disclosure/dialog"), source: source("Dialog/DialogActivator.vue") },
    { name: "Dialog.Content", docs: docs("disclosure/dialog"), source: source("Dialog/DialogContent.vue") },
    { name: "Dialog.Title", docs: docs("disclosure/dialog"), source: source("Dialog/DialogTitle.vue") },
    inputRoot,
    inputControl,
    { name: "Dialog.Close", docs: docs("disclosure/dialog"), source: source("Dialog/DialogClose.vue") },
  ],
  Progress: [
    { name: "Progress.Root", docs: docs("semantic/progress"), source: source("Progress/ProgressRoot.vue") },
    { name: "Progress.Track", docs: docs("semantic/progress"), source: source("Progress/ProgressTrack.vue") },
    { name: "Progress.Fill", docs: docs("semantic/progress"), source: source("Progress/ProgressFill.vue") },
    button,
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2016-now Vuetify, LLC",
  url: "https://github.com/vuetifyjs/0/blob/v{version}/packages/0/LICENSE.md",
};
