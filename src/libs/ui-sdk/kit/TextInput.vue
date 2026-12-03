<script setup lang="ts">
import { Input } from "@ui-sdk/vue/input";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <Input
    class="hk-control hk-field"
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', $event)"
    @keydown.enter="emit('submit')"
  />
</template>
