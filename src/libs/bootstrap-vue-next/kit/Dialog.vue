<script setup lang="ts">
import { BModal } from "bootstrap-vue-next";
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { controls } = useMountContext();
</script>

<!-- teleportTo / bodyScrolling come from the createBootstrap defaults in ../index.ts. -->
<template>
  <BModal
    :model-value="open"
    :title
    :data-bs-theme="controls.isDark ? 'dark' : 'light'"
    lazy
    @update:model-value="emit('update:open', $event)"
  >
    <slot />
    <template #footer><slot name="footer" /></template>
  </BModal>
</template>
