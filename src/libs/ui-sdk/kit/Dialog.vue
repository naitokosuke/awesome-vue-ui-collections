<script setup lang="ts">
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from "@ui-sdk/vue/dialog";
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!--
  modal="trap-focus": a modal dialog (the default) makes the rest of the page inert and locks
  scrolling; this keeps Tab inside the dialog and leaves the page alone (see ../Demos.vue).
-->
<template>
  <Dialog :open modal="trap-focus" @update:open="emit('update:open', $event)">
    <DialogBackdrop class="hk-backdrop" :container="overlay" />
    <DialogContent class="hk-popup hk-dialog" :container="overlay">
      <div class="hk-dialog-header">
        <DialogTitle class="hk-dialog-title">{{ title }}</DialogTitle>
        <DialogClose aria-label="Close dialog" class="hk-icon-button">×</DialogClose>
      </div>
      <slot />
      <div class="hk-dialog-footer"><slot name="footer" /></div>
    </DialogContent>
  </Dialog>
</template>
