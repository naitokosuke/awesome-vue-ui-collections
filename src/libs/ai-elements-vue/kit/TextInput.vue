<script setup lang="ts">
import { InputGroup, InputGroupInput } from "../ui/input-group";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <InputGroup>
    <InputGroupInput
      :model-value
      :placeholder
      :aria-label="ariaLabel"
      @update:model-value="emit('update:modelValue', String($event))"
      @keydown.enter="emit('submit')"
    />
  </InputGroup>
</template>
