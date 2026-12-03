<script setup lang="ts">
import { InputGroup, InputGroupTextarea } from "../ui/input-group";
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <InputGroup>
    <InputGroupTextarea
      :model-value
      :placeholder
      :aria-label="ariaLabel"
      :rows="3"
      @update:model-value="emit('update:modelValue', String($event))"
    />
  </InputGroup>
</template>
