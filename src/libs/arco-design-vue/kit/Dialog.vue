<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!-- AModal renders no dialog role: its attrs land on its container, so they add one. -->
<template>
  <a-modal
    :visible="open"
    :title
    :width="560"
    :popup-container="overlay"
    aria-modal="true"
    role="dialog"
    unmount-on-close
    :aria-label="title"
    @update:visible="emit('update:open', $event)"
  >
    <slot />
    <template #footer><slot name="footer" /></template>
  </a-modal>
</template>
