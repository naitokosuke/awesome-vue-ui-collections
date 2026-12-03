<script setup lang="ts">
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!--
  Reka UI's DatePicker / DateField take @internationalized/date values, a package this project
  doesn't depend on (and Reka doesn't re-export its parser), so a native date input it is.
-->
<template>
  <input
    class="hk-control hk-field"
    type="date"
    :value="modelValue"
    :aria-label="ariaLabel"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  >
</template>
