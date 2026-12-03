<script setup lang="ts">
import { Dialog, DialogHeader } from "@astryx-vue/core/Dialog";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
</script>

<!-- A native <dialog> opened with showModal(): it stays in the scope and renders in the top layer. -->
<template>
  <Dialog :is-open="open" width="560px" @open-change="emit('update:open', $event)">
    <DialogHeader has-close-button :title />
    <div v-if="open" class="body"><slot /></div>
    <div class="actions"><slot name="footer" /></div>
  </Dialog>
</template>

<style scoped>
/* Body and actions line up with DialogHeader's own inset (as in Demos.vue). */
.body {
  padding: 4px 12px 0;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 12px 12px;
}
</style>
