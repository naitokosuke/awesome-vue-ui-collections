import "./style.css";
import PrimeVue from "primevue/config";
import { shade, tint, wantsDarkText } from "../color";
import { bindScopeVars, mountLibrary, workaround } from "../mount";
import type { MountContext } from "../types";
import Demos from "./Demos.vue";

// Shade scale around the chosen color (= 500), like the Tailwind palette Volt's `--p-primary-*` defaults use.
const SCALE: Record<number, (hex: string) => string> = {
  50: (hex) => tint(hex, 0.95),
  100: (hex) => tint(hex, 0.9),
  200: (hex) => tint(hex, 0.75),
  300: (hex) => tint(hex, 0.55),
  400: (hex) => tint(hex, 0.35),
  500: (hex) => hex,
  600: (hex) => shade(hex, 0.15),
  700: (hex) => shade(hex, 0.3),
  800: (hex) => shade(hex, 0.45),
  900: (hex) => shade(hex, 0.6),
  950: (hex) => shade(hex, 0.75),
};

/** The `--p-primary-*` scale around `hex`, with `hex` itself as the primary in both modes (it's already the dark-mode shade). */
function primaryVars(hex: string) {
  const vars: Record<string, string> = {};
  for (const [step, derive] of Object.entries(SCALE)) vars[`--p-primary-${step}`] = derive(hex);
  vars["--p-primary-color"] = hex;
  vars["--p-primary-hover-color"] = shade(hex, 0.15);
  vars["--p-primary-active-color"] = shade(hex, 0.3);
  vars["--p-primary-contrast-color"] = wantsDarkText(hex) ? "#18181b" : "#ffffff";
  return vars;
}

const SCOPE = `:where([data-lib="volt"])`;

/** PrimeVue's runtime base <style> (`.p-hidden-accessible`, `.p-overflow-hidden`), with every rule under SCOPE. */
function scopeBaseStyle(style: HTMLStyleElement) {
  if (style.textContent?.startsWith(SCOPE)) return;
  style.textContent = [...style.sheet!.cssRules]
    .map((rule) => (rule instanceof CSSStyleRule ? `${SCOPE} ${rule.cssText}` : rule.cssText))
    .join("\n");
}

export function mount(context: MountContext) {
  const { controls } = context;
  // Volt's components pass `unstyled` themselves; setting it globally too keeps PrimeVue from loading its theme.
  mountLibrary(context, Demos, (app) => app.use(PrimeVue, { unstyled: true }));
  const base = () => document.querySelector<HTMLStyleElement>('style[data-primevue-style-id="base"]');
  workaround({
    reason:
      "PrimeVue writes its base CSS (`.p-hidden-accessible`, `.p-overflow-hidden`) into a runtime <style> as its " +
      "first component mounts, even unstyled, out of reach of the build-time scoping: it's rewritten to this " +
      "library's scope",
    assumes: () => base()?.sheet != null,
    apply: () => {
      scopeBaseStyle(base()!);
      // PrimeVue loads it once per page and never removes it; scoped, it can stay.
      return () => {};
    },
  });
  // Inline vars on the scope elements win over both the `:root` and `.dark` token rules.
  bindScopeVars(context, () => (controls.color ? primaryVars(controls.color) : null));
}
