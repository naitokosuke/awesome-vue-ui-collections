<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<!-- No checkbox in Vue Bits: a native one. -->
<template>
  <input
    class="size-4 cursor-pointer accent-zinc-900 dark:accent-zinc-100"
    type="checkbox"
    :checked="modelValue"
    :aria-label="ariaLabel"
    @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
  />
</template>
