<script setup lang="ts">
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
</script>

<!-- teleport / lockScroll come from Dialog.setPropsDefaults in ../index.ts. -->
<template>
  <var-dialog
    :show="open"
    :title
    width="560"
    :confirm-button="false"
    :cancel-button="false"
    @update:show="emit('update:open', $event)"
  >
    <slot />
    <template #actions><slot name="footer" /></template>
  </var-dialog>
</template>
