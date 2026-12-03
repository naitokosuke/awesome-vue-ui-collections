<script setup lang="ts">
import { useMountContext } from "../../mount";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!--
  As in Demos.vue: modal=false, as a modal Reka dialog locks <body> with no opt-out and shadcn's
  DialogOverlay only renders for modal dialogs, so the backdrop is plain markup. A non-modal dialog
  still closes on Escape and outside clicks.
-->
<template>
  <Teleport :to="overlay">
    <div v-if="open" class="fixed inset-0 z-50 bg-black/80" />
  </Teleport>
  <Dialog :open :modal="false" @update:open="emit('update:open', $event)">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{{ title }}</DialogTitle> </DialogHeader>
      <slot />
      <DialogFooter><slot name="footer" /></DialogFooter>
    </DialogContent>
  </Dialog>
</template>
