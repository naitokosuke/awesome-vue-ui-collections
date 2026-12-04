import { useEventListener } from "@vueuse/core";
import { nextTick, onScopeDispose } from "vue";
import type { Router } from "vue-router";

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

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Logos and names travel between the examples app's pages (a same-document view transition around
 * each navigation) and to and from the compare and libraries pages (cross-document, see index.html).
 * Call it from a component's setup: it adds the router's guards and the page's listeners.
 */
export function useTravel(router: Router) {
  useEventListener(window, "pageswap", nameTravelers);
  useEventListener(window, "pagereveal", nameTravelers);

  /** Ends the running transition's update: the new page is rendered. */
  let rendered: (() => void) | null = null;

  // After the data loaders' guards (registered first), so the old page stays live while a library
  // loads, and the snapshot is only taken once the new page can render at once.
  const removeBefore = router.beforeResolve((to, from) => {
    if (!document.startViewTransition || reducedMotion() || to.path === from.path) return;
    nameTravelers();
    return new Promise<void>((proceed) => {
      document.startViewTransition(
        () =>
          new Promise<void>((done) => {
            rendered = done;
            proceed();
          }),
      );
    });
  });

  const removeAfter = router.afterEach(async () => {
    if (!rendered) return;
    await nextTick();
    nameTravelers();
    rendered();
    rendered = null;
  });

  onScopeDispose(() => {
    removeBefore();
    removeAfter();
  });
}

/** The view-transition names (see nameTravelers): an example's name, a library's logo and name. */
export const travelName = {
  example: (id: string) => `example-name-${id}`,
  libLogo: (id: string) => `lib-logo-${id}`,
  libName: (id: string) => `lib-name-${id}`,
};
