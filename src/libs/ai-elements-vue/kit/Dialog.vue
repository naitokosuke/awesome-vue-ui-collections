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
  As in Demos.vue: modal=false, since a modal Reka dialog always locks <body>, and shadcn's
  DialogOverlay only renders for modal dialogs, so the backdrop is plain markup. A click on it is a
  click outside the dialog, which closes it.
-->
<template>
  <Teleport :to="overlay">
    <div v-if="open" class="fixed inset-0 z-50 bg-black/80" />
  </Teleport>
  <Dialog :open :modal="false" @update:open="emit('update:open', $event)">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{{ title }}</DialogTitle>
      </DialogHeader>
      <slot />
      <DialogFooter>
        <slot name="footer" />
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
