<script setup lang="ts">
import { Field } from "@ark-ui/vue";
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<template>
  <Field.Root>
    <Field.Textarea
      class="hk-control hk-field hk-textarea"
      :model-value
      :placeholder
      :aria-label="ariaLabel"
      rows="3"
      @update:model-value="emit('update:modelValue', String($event))"
    />
  </Field.Root>
</template>
