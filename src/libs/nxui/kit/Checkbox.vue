<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<!-- nxui's toggle, SquishSwitch, is a switch, not a checkbox: a native checkbox in its zinc instead. -->
<template>
  <input
    class="size-4 cursor-pointer accent-zinc-900 dark:accent-zinc-100"
    type="checkbox"
    :checked="modelValue"
    :aria-label="ariaLabel"
    @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
  />
</template>
