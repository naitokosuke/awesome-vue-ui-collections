<script setup lang="ts">
import { TextInput } from "@astryx-vue/core/TextInput";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <TextInput
    :model-value
    :label="ariaLabel"
    is-label-hidden
    :placeholder
    width="100%"
    @update:model-value="emit('update:modelValue', $event)"
    @enter="emit('submit')"
  />
</template>
