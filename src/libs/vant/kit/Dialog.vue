<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!-- Vant's dialog only handles Escape on itself (as its cancel action, hence show-cancel-button, which the
     footer slot replaces): the body handles it for its fields. Without the confirm button, Enter doesn't close it. -->
<template>
  <van-dialog
    :show="open"
    :title
    :aria-label="title"
    :width="560"
    :teleport="overlay"
    :lock-scroll="false"
    :show-confirm-button="false"
    close-on-click-overlay
    destroy-on-close
    show-cancel-button
    @update:show="emit('update:open', $event)"
  >
    <div class="body" @keydown.esc="emit('update:open', false)"><slot /></div>
    <template #footer>
      <div class="footer"><slot name="footer" /></div>
    </template>
  </van-dialog>
</template>

<style scoped>
.body {
  padding: var(--van-padding-md) var(--van-padding-lg);
  color: var(--van-text-color);
}

.footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--van-padding-xs);
  padding: var(--van-padding-xs) var(--van-padding-lg) var(--van-padding-md);
}
</style>
