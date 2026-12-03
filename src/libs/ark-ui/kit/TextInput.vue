<script setup lang="ts">
import { Field } from "@ark-ui/vue";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <Field.Root>
    <Field.Input
      class="hk-control hk-field"
      :model-value
      :placeholder
      :aria-label="ariaLabel"
      @update:model-value="emit('update:modelValue', String($event))"
      @keydown.enter="emit('submit')"
    />
  </Field.Root>
</template>
