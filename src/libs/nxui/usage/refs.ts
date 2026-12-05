import type { License, ComponentRef, UsageRefs } from "../../../code/refs";

// Copied from registry/new-york/<folder>/ at this commit.
const sha = "cdcade414e86e6ce71783f9fda19d31410570cbb";
const ref = (name: string, folder: string, docs: string): ComponentRef => ({
  name,
  docs: `https://nxui.geoql.in/docs/${docs}`,
  source: `https://github.com/vinayakkulkarni/nxui/blob/${sha}/registry/new-york/${folder}/${name}.vue`,
});

const button = ref("SpecularButton", "specular-button", "components/specular-button");

export const refs: UsageRefs = {
  Button: [button],
  Card: [ref("SpotlightCard", "spotlight-card", "components/spotlight-card")],
  TextAnimation: [ref("SplitText", "split-text", "text-animations/split-text")],
  Background: [ref("Aurora", "aurora", "backgrounds/aurora")],
  Animation: [ref("Magnet", "magnet", "animations/magnet")],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "MIT",
  copyright: "Copyright (c) 2026-current Vinayak Kulkarni <inbox.vinayak@gmail.com>",
  url: `https://github.com/vinayakkulkarni/nxui/blob/${sha}/LICENSE`,
};
