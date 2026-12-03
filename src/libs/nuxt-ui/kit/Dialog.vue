<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!--
  As in Demos.vue: modal=false, as a modal UModal locks <body> with no opt-out, so the backdrop is
  plain markup; z-50 keeps both above the page. A non-modal dialog still closes on Escape and outside clicks.
-->
<template>
  <Teleport :to="overlay">
    <div v-if="open" class="fixed inset-0 z-50 bg-elevated/75" />
  </Teleport>
  <UModal
    :open
    :modal="false"
    :title
    :ui="{ content: 'z-50', footer: 'justify-end' }"
    @update:open="emit('update:open', $event)"
  >
    <template #body><slot /></template>
    <template #footer><slot name="footer" /></template>
  </UModal>
</template>
