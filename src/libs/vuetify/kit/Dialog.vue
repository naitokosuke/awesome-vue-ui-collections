<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<template>
  <v-dialog
    :model-value="open"
    :attach="overlay"
    max-width="560"
    scroll-strategy="none"
    @update:model-value="emit('update:open', $event)"
  >
    <v-card :title>
      <v-card-text><slot /></v-card-text>
      <v-card-actions>
        <v-spacer />
        <slot name="footer" />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
