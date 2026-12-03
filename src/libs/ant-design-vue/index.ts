import { mountLibrary, workaround } from "../mount";
import type { MountContext } from "../types";
import Demos from "./Demos.vue";

/**
 * The `<style>` elements Ant Design Vue injects into <head> at runtime: its components' CSS-in-JS
 * (`data-css-hash`, cssinjs's `ATTR_MARK`), @ant-design/icons-vue's `.anticon` base styles
 * (`vc-icon-key`), and the scroll lock an open modal puts on the page (`html body { overflow-y: hidden }`
 * from _util/hooks/useScrollLocker.js, marked `vc-util-key="vc-util-locker-…"`).
 */
const STYLE_SELECTOR = 'style[data-css-hash], style[vc-icon-key], style[vc-util-key^="vc-util-locker-"]';

/** Those `<style>` elements, kept while Ant Design Vue is unmounted (see below). */
let styles: HTMLStyleElement[] = [];

/** `a, :where(b, c) d` → `["a", ":where(b, c) d"]` */
function splitSelectorList(selectorText: string): string[] {
  const selectors: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < selectorText.length; i++) {
    const char = selectorText[i];
    if (char === "(" || char === "[") depth++;
    else if (char === ")" || char === "]") depth--;
    else if (char === "," && depth === 0) {
      selectors.push(selectorText.slice(start, i).trim());
      start = i + 1;
    }
  }
  selectors.push(selectorText.slice(start).trim());
  return selectors;
}

/**
 * Puts every top-level rule of the sheet under `:where([data-lib="<id>"])`, as a descendant, like
 * build/scope-library-css.ts does at build time and without changing specificity. Component rules
 * start at their own classes (`:where(.css-…).ant-btn`, `.anticon`); the scroll lock's `html body`
 * then matches nothing, which is the point: the modal is in the overlay host and the page never scrolls.
 */
function scopeSheet(sheet: CSSStyleSheet, id: string) {
  const scope = `:where([data-lib="${id}"])`;
  const walk = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        if (rule.selectorText.startsWith(scope)) continue;
        rule.selectorText = splitSelectorList(rule.selectorText)
          .map((selector) => `${scope} ${selector}`)
          .join(", ");
      } else if (rule instanceof CSSGroupingRule) walk(rule.cssRules);
    }
  };
  walk(sheet.cssRules);
}

export function mount(context: MountContext) {
  const id = context.overlay.dataset.lib!;
  workaround({
    reason:
      "Ant Design Vue injects `<style>` elements into <head> at runtime (its CSS-in-JS, its icons' styles and the " +
      "modal's scroll lock on `html body`), out of reach of build/scope-library-css.ts: their rules are scoped as " +
      "they arrive, and they're taken out with the library and put back when it mounts again " +
      "(cssinjs injects its keyframes only once per page)",
    apply: () => {
      const scopeAll = () => {
        for (const style of document.head.querySelectorAll<HTMLStyleElement>(STYLE_SELECTOR)) {
          if (style.sheet) scopeSheet(style.sheet, id);
        }
      };
      // A `<style>` is reparsed from its text whenever it's (re)inserted or rewritten, which drops the scoping.
      const observer = new MutationObserver(scopeAll);
      observer.observe(document.head, { childList: true, subtree: true, characterData: true });
      document.head.append(...styles);
      scopeAll();
      return () => {
        observer.disconnect();
        styles = [...document.head.querySelectorAll<HTMLStyleElement>(STYLE_SELECTOR)];
        for (const style of styles) style.remove();
      };
    },
  });
  mountLibrary(context, Demos);
}
