<script setup lang="ts">
import { Dialog, DialogClose, DialogContent, DialogOverlay, DialogPortal, DialogTitle } from "@vizejs/ui/dialog";
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<template>
  <Dialog :open @update:open="emit('update:open', $event)">
    <DialogPortal :to="overlay">
      <!-- Re-open a theme scope: the portal content lives outside Root's. -->
      <div class="vz-kit-dialog" data-vize-theme="headless">
        <DialogOverlay />
        <!-- lock-scroll would set overflow on <html>/<body>. -->
        <DialogContent :lock-scroll="false">
          <div class="hk-dialog-header">
            <DialogTitle class="hk-dialog-title">{{ title }}</DialogTitle>
            <DialogClose aria-label="Close dialog" class="hk-icon-button">×</DialogClose>
          </div>
          <slot />
          <div class="hk-dialog-footer"><slot name="footer" /></div>
        </DialogContent>
      </div>
    </DialogPortal>
  </Dialog>
</template>

<!--
  DialogContent puts `class` on a host wrapper, and DialogOverlay too, so the parts themselves are
  styled here: Vize's component-dialog.css (loaded by the adapter) positions them, this gives them
  the shared headless look (.hk-popup / .hk-dialog in ../../headless-kit.css).
-->
<style>
[data-lib="vize-ui"] .vz-kit-dialog {
  & [data-vize-ui="dialog-overlay"] {
    background: rgb(0 0 0 / 0.4);
  }

  & [data-vize-ui="dialog-content"] {
    display: flex;
    flex-direction: column;
    gap: 16px;
    inline-size: min(560px, calc(100vw - 32px));
    padding: 20px;
    border-radius: 6px;
    background: var(--hl-bg);
    color: var(--hl-fg);
    font: 14px / 1.4 system-ui, sans-serif;
    box-shadow: var(--hl-popup-shadow);
  }
}
</style>
