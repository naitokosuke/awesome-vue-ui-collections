import type { License, UsageRefs } from "../../../code/refs";

const docs = (path: string) => `https://inspira-ui.com/docs/en/components/${path}`;
// Upstream, at the commit the copies in ../ui were taken from.
const source = (path: string) =>
  `https://github.com/unovue/inspira-ui/blob/cc384ec9d240bbbadb6b8e7375d20d3657f071a7/app/components/inspira/ui/${path}`;

const button = {
  name: "InteractiveHoverButton",
  docs: docs("buttons/interactive-hover-button"),
  source: source("interactive-hover-button/InteractiveHoverButton.vue"),
};

export const refs: UsageRefs = {
  Button: [button],
  Card: [
    { name: "CardSpotlight", docs: docs("cards/card-spotlight"), source: source("card-spotlight/CardSpotlight.vue") },
  ],
  TextAnimation: [
    {
      name: "TextGenerateEffect",
      docs: docs("text-animations/text-generate-effect"),
      source: source("text-generate-effect/TextGenerateEffect.vue"),
    },
  ],
  Background: [
    {
      name: "AuroraBackground",
      docs: docs("backgrounds/aurora-background"),
      source: source("aurora-background/AuroraBackground.vue"),
    },
  ],
  Animation: [
    { name: "BorderBeam", docs: docs("special-effects/border-beam"), source: source("border-beam/BorderBeam.vue") },
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2024-2026 rahulv.dev",
  url: "https://github.com/unovue/inspira-ui/blob/cc384ec9d240bbbadb6b8e7375d20d3657f071a7/LICENSE",
};
