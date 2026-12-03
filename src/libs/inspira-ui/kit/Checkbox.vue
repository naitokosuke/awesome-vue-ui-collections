<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<!-- No checkbox in Inspira UI: a native one in the theme's primary color. -->
<template>
  <input
    class="accent-primary size-4 cursor-pointer"
    type="checkbox"
    :checked="modelValue"
    :aria-label="ariaLabel"
    @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
  />
</template>
