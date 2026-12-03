<script setup lang="ts">
import { useMountContext } from "../../mount";
import Dialog from "../ui/Dialog.vue";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!--
  As in Demos.vue: modal=false, as a modal PrimeVue dialog adds a class and scrollbar padding to <body>.
  The backdrop is plain markup under the dialog's z-index (1100), closing it like a dismissable mask.
-->
<template>
  <Teleport :to="overlay">
    <div v-if="open" class="fixed inset-0 z-1000 bg-black/50" @click="emit('update:open', false)" />
  </Teleport>
  <Dialog
    :visible="open"
    :header="title"
    :modal="false"
    :append-to="overlay"
    class="w-[35rem]"
    @update:visible="emit('update:open', $event)"
  >
    <slot />
    <template #footer><slot name="footer" /></template>
  </Dialog>
</template>
