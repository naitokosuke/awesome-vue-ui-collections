<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<template>
  <n-modal
    :show="open"
    preset="card"
    :title
    :to="overlay"
    :block-scroll="false"
    style="width: 560px; max-width: calc(100vw - 32px)"
    @update:show="emit('update:open', $event)"
  >
    <slot />
    <template #footer>
      <n-space justify="end"><slot name="footer" /></n-space>
    </template>
  </n-modal>
</template>
