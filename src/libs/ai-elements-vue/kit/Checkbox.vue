<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<!-- AI Elements has no checkbox: a native one in the theme's primary color. -->
<template>
  <input
    class="accent-primary focus-visible:ring-ring/50 size-4 cursor-pointer rounded-sm outline-none focus-visible:ring-3"
    type="checkbox"
    :checked="modelValue"
    :aria-label="ariaLabel"
    @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
  />
</template>
