<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<template>
  <Select :model-value @update:model-value="emit('update:modelValue', String($event))">
    <SelectTrigger class="w-full" :aria-label="ariaLabel"><SelectValue /></SelectTrigger>
    <!-- body-lock / outside-pointer-events would set overflow and pointer-events on <body> (as in Demos.vue). -->
    <SelectContent :body-lock="false" :disable-outside-pointer-events="false">
      <SelectItem v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</SelectItem>
    </SelectContent>
  </Select>
</template>
