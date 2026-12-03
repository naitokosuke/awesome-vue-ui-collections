<script setup lang="ts">
import { ODialog } from "@oruga-ui/oruga-next";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
</script>

<!-- Teleport target and scroll handling come from createOruga() in ../index.ts. -->
<template>
  <o-dialog :active="open" :title max-width="560px" @update:active="emit('update:open', $event)">
    <slot />
    <template #footer><slot name="footer" /></template>
  </o-dialog>
</template>
