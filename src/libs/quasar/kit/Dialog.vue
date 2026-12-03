<script setup lang="ts">
import { QBtn, QCard, QCardActions, QCardSection, QDialog } from "quasar";
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { controls } = useMountContext();
</script>

<!--
  `seamless`: a modal QDialog locks scrolling via classes/styles on <html>/<body>, but has no backdrop
  and ignores Escape, so Escape is handled here (QDialog focuses its content when shown).
-->
<template>
  <q-dialog
    :model-value="open"
    seamless
    @update:model-value="emit('update:open', $event)"
    @keydown.esc="emit('update:open', false)"
  >
    <q-card :dark="controls.isDark" style="width: 560px; max-width: 90vw">
      <q-card-section class="row items-center no-wrap q-pb-none">
        <h2 class="text-h6 q-my-none col">{{ title }}</h2>
        <q-btn aria-label="Close" dense flat icon="close" round @click="emit('update:open', false)" />
      </q-card-section>
      <q-card-section><slot /></q-card-section>
      <q-card-actions align="right"><slot name="footer" /></q-card-actions>
    </q-card>
  </q-dialog>
</template>
