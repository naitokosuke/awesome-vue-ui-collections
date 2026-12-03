<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { overlay } = useMountContext();
</script>

<template>
  <v-select
    :model-value
    :items="options"
    item-title="label"
    item-value="value"
    :aria-label="ariaLabel"
    :menu-props="{ attach: overlay }"
    density="compact"
    hide-details
    variant="outlined"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
