<script setup lang="ts">
import { IInput } from "../ui/input";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <IInput
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    class="h-9"
    container-class="w-full"
    @update:model-value="emit('update:modelValue', String($event))"
    @keydown.enter="emit('submit')"
  />
</template>
