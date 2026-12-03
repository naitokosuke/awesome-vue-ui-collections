<script setup lang="ts">
import { Dialog } from "@vuetify/v0";
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!--
  Dialog.Content is a native <dialog> opened with showModal(): top layer, ::backdrop, inertness and
  Escape come from the browser, no body locks. A backdrop press closes it (closeOnClickOutside).
  It has no portal of its own, so it is teleported to sit in the overlay host.
-->
<template>
  <Dialog.Root :model-value="open" @update:model-value="emit('update:open', $event)">
    <Teleport :to="overlay">
      <Dialog.Content class="hk-popup hk-dialog v0-kit-dialog">
        <template v-if="open">
          <div class="hk-dialog-header">
            <Dialog.Title class="hk-dialog-title">{{ title }}</Dialog.Title>
            <Dialog.Close aria-label="Close dialog" class="hk-icon-button">×</Dialog.Close>
          </div>
          <slot />
          <div class="hk-dialog-footer"><slot name="footer" /></div>
        </template>
      </Dialog.Content>
    </Teleport>
  </Dialog.Root>
</template>

<style>
/* The UA's dialog styles: inset 0 would stretch it, and the shared display would show it closed. */
[data-lib="vuetify0"] .v0-kit-dialog {
  inset-block-end: auto;
  inset-inline-end: auto;

  &:not([open]) {
    display: none;
  }

  &::backdrop {
    background: rgb(0 0 0 / 0.4);
  }
}
</style>
