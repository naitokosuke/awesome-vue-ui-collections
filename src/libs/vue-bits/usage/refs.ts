import type { License, ComponentRef, UsageRefs } from "../../../code/refs";

// Copied from src/content/<Category>/<Name>/<Name>.vue at this commit.
const sha = "2c2abc6e78f3e98df22e62e99e04d1be8cbdcb16";
const ref = (name: string, category: string, docs: string): ComponentRef => ({
  name,
  docs: `https://vue-bits.dev/${docs}`,
  source: `https://github.com/DavidHDev/vue-bits/blob/${sha}/src/content/${category}/${name}/${name}.vue`,
});

export const refs: UsageRefs = {
  Button: [ref("SpecularButton", "Components", "components/specular-button")],
  Card: [ref("SpotlightCard", "Components", "components/spotlight-card")],
  TextAnimation: [ref("SplitText", "TextAnimations", "text-animations/split-text")],
  Background: [ref("Aurora", "Backgrounds", "backgrounds/aurora")],
  Animation: [ref("Magnet", "Animations", "animations/magnet")],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT + Commons Clause",
  copyright: "Copyright (c) 2025 David Haz",
  url: `https://github.com/DavidHDev/vue-bits/blob/${sha}/LICENSE.md`,
};
