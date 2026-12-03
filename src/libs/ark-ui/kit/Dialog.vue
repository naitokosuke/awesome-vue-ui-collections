<script setup lang="ts">
import { Dialog } from "@ark-ui/vue";
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!--
  modal=false: a modal dialog locks <body> (see ../Demos.vue). Focus trapping and closing on an
  outside press (the backdrop) are kept, and the backdrop is Ark's own part.
-->
<template>
  <Dialog.Root
    :open
    :modal="false"
    close-on-interact-outside
    lazy-mount
    trap-focus
    unmount-on-exit
    @update:open="emit('update:open', $event)"
  >
    <Teleport :to="overlay">
      <Dialog.Backdrop class="hk-backdrop" />
      <Dialog.Positioner>
        <Dialog.Content class="hk-popup hk-dialog">
          <div class="hk-dialog-header">
            <Dialog.Title class="hk-dialog-title">{{ title }}</Dialog.Title>
            <Dialog.CloseTrigger aria-label="Close dialog" class="hk-icon-button">×</Dialog.CloseTrigger>
          </div>
          <slot />
          <div class="hk-dialog-footer"><slot name="footer" /></div>
        </Dialog.Content>
      </Dialog.Positioner>
    </Teleport>
  </Dialog.Root>
</template>
