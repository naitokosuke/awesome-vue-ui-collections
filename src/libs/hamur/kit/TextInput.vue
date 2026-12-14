<script setup lang="ts">
import { Input } from "@hamur/ui-vue/input";
import type { KitTextInputEmits, KitTextInputProps } from "../../kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
</script>

<template>
  <Input
    class="hk-control hk-field"
    :value="modelValue"
    :placeholder
    :aria-label="ariaLabel"
    @value-change="emit('update:modelValue', $event)"
    @keydown.enter="emit('submit')"
  />
</template>
