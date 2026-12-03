<script setup lang="ts">
import { Input } from "@vuetify/v0";
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
</script>

<!-- v0 has no Textarea: Input.Control rendered as a <textarea>. -->
<template>
  <Input.Root :model-value :label="ariaLabel" @update:model-value="emit('update:modelValue', String($event))">
    <Input.Control as="textarea" class="hk-control hk-field hk-textarea" :placeholder rows="3" />
  </Input.Root>
</template>
