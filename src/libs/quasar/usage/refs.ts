import type { License, ComponentRef, UsageRefs } from "../../../code/refs";

const docs = (page: string) => `https://quasar.dev/vue-components/${page}`;
const source = (path: string) =>
  `https://github.com/quasarframework/quasar/blob/quasar-v{version}/ui/src/components/${path}`;

const QBtn: ComponentRef = { name: "QBtn", docs: docs("button"), source: source("btn/QBtn.js") };
const QCard: ComponentRef = { name: "QCard", docs: docs("card"), source: source("card/QCard.js") };
const QCardSection: ComponentRef = {
  name: "QCardSection",
  docs: docs("card"),
  source: source("card/QCardSection.js"),
};
const QBadge: ComponentRef = { name: "QBadge", docs: docs("badge"), source: source("badge/QBadge.js") };
const QInput: ComponentRef = { name: "QInput", docs: docs("input"), source: source("input/QInput.js") };

export const refs: UsageRefs = {
  Button: [QBtn],
  TextInput: [QInput],
  Textarea: [QInput],
  Select: [{ name: "QSelect", docs: docs("select"), source: source("select/QSelect.js") }],
  Checkbox: [{ name: "QCheckbox", docs: docs("checkbox"), source: source("checkbox/QCheckbox.js") }],
  DateInput: [
    QInput,
    { name: "QIcon", docs: docs("icon"), source: source("icon/QIcon.js") },
    { name: "QPopupProxy", docs: docs("popup-proxy"), source: source("popup-proxy/QPopupProxy.js") },
    { name: "QDate", docs: docs("date"), source: source("date/QDate.js") },
  ],
  Tag: [QBadge],
  Tabs: [
    { name: "QTabs", docs: docs("tabs"), source: source("tabs/QTabs.js") },
    { name: "QTab", docs: docs("tabs"), source: source("tabs/QTab.js") },
  ],
  Card: [QCard, QCardSection, QBadge],
  Dialog: [
    QBtn,
    { name: "QDialog", docs: docs("dialog"), source: source("dialog/QDialog.js") },
    QCard,
    QCardSection,
    QInput,
    { name: "QCardActions", docs: docs("card"), source: source("card/QCardActions.js") },
  ],
  Progress: [
    { name: "QLinearProgress", docs: docs("linear-progress"), source: source("linear-progress/QLinearProgress.js") },
    QBtn,
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2015-present Razvan Stoenescu",
  url: "https://github.com/quasarframework/quasar/blob/quasar-v{version}/LICENSE",
};
