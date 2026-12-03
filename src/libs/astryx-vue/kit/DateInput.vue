<script setup lang="ts">
import { DateInput } from "@astryx-vue/core/DateInput";
import { computed } from "vue";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

const props = defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();

// Its value is a local Date; the contract's is "YYYY-MM-DD".
const date = computed(() => (props.modelValue ? new Date(`${props.modelValue}T00:00`) : null));
const pad = (n: number) => String(n).padStart(2, "0");
const toIso = (d: Date | null) => (d ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` : "");
</script>

<template>
  <DateInput
    :model-value="date"
    :label="ariaLabel"
    has-clear
    is-label-hidden
    @update:model-value="emit('update:modelValue', toIso($event))"
  />
</template>
