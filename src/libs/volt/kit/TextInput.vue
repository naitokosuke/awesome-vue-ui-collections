<script setup lang="ts">
import InputText from "../ui/InputText.vue";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <InputText
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    fluid
    @update:model-value="emit('update:modelValue', $event ?? '')"
    @keydown.enter="emit('submit')"
  />
</template>
