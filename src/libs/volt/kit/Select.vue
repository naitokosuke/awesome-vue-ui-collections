<script setup lang="ts">
import { useMountContext } from "../../mount";
import Select from "../ui/Select.vue";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { overlay } = useMountContext();
</script>

<template>
  <Select
    :model-value
    :options
    option-label="label"
    option-value="value"
    :aria-label="ariaLabel"
    :append-to="overlay"
    fluid
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
