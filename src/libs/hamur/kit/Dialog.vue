<script setup lang="ts">
import { Dialog } from "@hamur/ui-vue/dialog";
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!--
  modal="trap-focus": a modal dialog also locks the page's scroll and blocks pointer events outside
  it (see ../Demos.vue); a press on the backdrop is an outside press, which closes the dialog.
-->
<template>
  <Dialog.Root :open modal="trap-focus" @open-change="emit('update:open', $event)">
    <Dialog.Portal :container="overlay">
      <Dialog.Backdrop class="hk-backdrop" />
      <Dialog.Popup class="hk-popup hk-dialog">
        <div class="hk-dialog-header">
          <Dialog.Title class="hk-dialog-title">{{ title }}</Dialog.Title>
          <Dialog.Close aria-label="Close dialog" class="hk-icon-button">×</Dialog.Close>
        </div>
        <slot />
        <div class="hk-dialog-footer"><slot name="footer" /></div>
      </Dialog.Popup>
    </Dialog.Portal>
  </Dialog.Root>
</template>
