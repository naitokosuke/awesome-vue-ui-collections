import { bindHeadlessTheme } from "../headless-theme";
import { mountLibrary } from "../mount";
import type { MountContext } from "../types";
import Demos from "./Demos.vue";

export function mount(context: MountContext) {
  bindHeadlessTheme(context);
  // Components are imported locally in Demos.vue; Ark has no Portal, so popups are
  // sent to the overlay host there with <Teleport>.
  mountLibrary(context, Demos);
}
