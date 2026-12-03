<script setup lang="ts">
import { DialogClose, DialogContent, DialogPortal, DialogRoot, DialogTitle } from "reka-ui";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
</script>

<!--
  modal=false: a modal DialogRoot locks <body> with no opt-out (see ../Demos.vue); the backdrop is
  plain markup, and a press on it is an outside interaction, which closes the dialog.
-->
<template>
  <DialogRoot :open :modal="false" @update:open="emit('update:open', $event)">
    <DialogPortal>
      <div v-if="open" class="hk-backdrop" />
      <DialogContent class="hk-popup hk-dialog" :aria-describedby="undefined">
        <div class="hk-dialog-header">
          <DialogTitle class="hk-dialog-title">{{ title }}</DialogTitle>
          <DialogClose aria-label="Close dialog" class="hk-icon-button">×</DialogClose>
        </div>
        <slot />
        <div class="hk-dialog-footer"><slot name="footer" /></div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
