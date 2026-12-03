<script setup lang="ts">
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
</script>

<!-- TDesign's dialog has no role: it goes on its outer element, which gets the attrs. Attached to the
     overlay host by Root's config; prevent-scroll-through would add a style element locking <body>. -->
<template>
  <t-dialog
    :visible="open"
    :header="title"
    aria-modal="true"
    role="dialog"
    :aria-label="title"
    destroy-on-close
    width="560px"
    :prevent-scroll-through="false"
    @close="emit('update:open', false)"
  >
    <slot />
    <template #footer><slot name="footer" /></template>
  </t-dialog>
</template>
