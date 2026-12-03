<script setup lang="ts">
import { Input } from "@vuetify/v0";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- v0 has no date picker component: Input with a native date control. -->
<template>
  <Input.Root
    :model-value
    type="date"
    :label="ariaLabel"
    @update:model-value="emit('update:modelValue', String($event))"
  >
    <Input.Control class="hk-control hk-field" />
  </Input.Root>
</template>
