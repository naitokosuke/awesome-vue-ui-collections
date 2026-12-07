import { useEventListener } from "@vueuse/core";

/**
 * Elements that travel between pages carry `data-travel` with their view-transition name: a
 * library's logo and name (`lib-logo-<id>`, `lib-name-<id>`, the names the compare and libraries
 * pages use) and an example's name. On a list they are its cards, on a page its breadcrumb.
 *
 * Only those in view get their name, decided as the page is left and as it is shown: a transition
 * draws named elements unclipped, so one scrolled under the bars would appear out of nowhere.
 */
function nameTravelers() {
  const crumbs = document.querySelector(".crumbs");
  const top = crumbs?.getBoundingClientRect().bottom ?? 0;
  for (const el of document.querySelectorAll<HTMLElement>("[data-travel]")) {
    const rect = el.getBoundingClientRect();
    // The breadcrumb is sticky, so always in view; the rest only below it.
    const inView = rect.width > 0 && (!!crumbs?.contains(el) || (rect.top >= top && rect.bottom <= innerHeight));
    el.style.viewTransitionName = inView ? el.dataset.travel! : "";
  }
}

/**
 * Logos and names travel between the examples' pages, and to and from the compare and libraries
 * pages: each is its own document, crossed with a cross-document view transition (src/shared/styles/page.css).
 * Call it from a component's setup.
 */
export function useTravel() {
  useEventListener(window, "pageswap", nameTravelers);
  useEventListener(window, "pagereveal", nameTravelers);
}

/** The view-transition names (see nameTravelers): an example's name, a library's logo and name. */
export const travelName = {
  example: (id: string) => `example-name-${id}`,
  libLogo: (id: string) => `lib-logo-${id}`,
  libName: (id: string) => `lib-name-${id}`,
};
