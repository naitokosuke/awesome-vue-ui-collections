import { KIT_PARTS } from "./kit";
import type { Kind } from "./types";

/**
 * What a kind's libraries are compared on, in the order the code page lists them. Most kinds are about
 * the parts an app's UI is built from: the kit's (but Root, a library's provider, which is part of
 * its setup). Fancy libraries play another role, making a page come alive, so they are compared on
 * the effects their docs lead with. A library has a usage file for a part,
 * `src/libs/<id>/usage/<Part>.vue`, only when it provides a component for it: the small UI written
 * the way that library's own docs would. A tab lists the parts its libraries provide.
 */
const UI_PARTS = [...KIT_PARTS.filter((part) => part !== "Root"), "Switch"] as const;

export const PARTS = [...UI_PARTS, "TextAnimation", "Background", "Animation"] as const;
export type Part = (typeof PARTS)[number];

const EFFECT_PARTS: readonly Part[] = ["TextAnimation", "Background", "Animation", "Button", "Card"];

export const KIND_PARTS: Record<Kind, readonly Part[]> = {
  "styled": UI_PARTS,
  "copy-paste": UI_PARTS,
  "headless": UI_PARTS,
  "fancy": EFFECT_PARTS,
};
