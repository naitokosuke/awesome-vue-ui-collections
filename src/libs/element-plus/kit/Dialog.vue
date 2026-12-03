<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<template>
  <el-dialog
    :model-value="open"
    :title
    width="560"
    :append-to="overlay"
    :lock-scroll="false"
    destroy-on-close
    @update:model-value="emit('update:open', $event)"
  >
    <slot />
    <template #footer><slot name="footer" /></template>
  </el-dialog>
</template>
