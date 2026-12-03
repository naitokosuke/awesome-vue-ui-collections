<script setup lang="ts">
import { Input } from "@vuetify/v0";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<!-- Input.Root's label becomes the control's aria-label. -->
<template>
  <Input.Root :model-value :label="ariaLabel" @update:model-value="emit('update:modelValue', String($event))">
    <Input.Control class="hk-control hk-field" :placeholder @keydown.enter="emit('submit')" />
  </Input.Root>
</template>
