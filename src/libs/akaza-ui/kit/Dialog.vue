<script setup lang="ts">
import { Button, Dialog } from "akaza-ui";
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!--
  Dialog's `teleport` takes a selector, and the overlay host needn't have an id: the dialog is
  teleported with Vue's own Teleport instead, its own turned off.
  Dialog is always modal: while it's open, it sets overflow:hidden on <body> and makes everything
  outside it inert, with no option to opt out (see ../Demos.vue). Both are undone on close.
-->
<template>
  <Teleport :to="overlay">
    <Dialog
      :model-value="open"
      :title
      :teleport="false"
      :ui="{ overlay: 'hk-backdrop', content: 'hk-popup hk-dialog ak-kit-dialog', footer: 'hk-dialog-footer' }"
      @update:model-value="emit('update:open', $event)"
    >
      <template #header="{ close, titleId }">
        <div class="hk-dialog-header">
          <h2 :id="titleId" class="hk-dialog-title">{{ title }}</h2>
          <Button aria-label="Close dialog" class="hk-icon-button" @click="close('close-button')">×</Button>
        </div>
      </template>
      <template #body><slot /></template>
      <template #footer><slot name="footer" /></template>
    </Dialog>
  </Teleport>
</template>

<style>
/* Akaza UI centers its content with `translate`; drop the shared look's transform. */
[data-lib="akaza-ui"] .ak-kit-dialog {
  transform: none;
}
</style>
