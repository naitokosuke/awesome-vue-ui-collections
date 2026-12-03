<script setup lang="ts">
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<!-- ACheckbox's native input is named by its <label>, so the name is its (visually hidden) label text. -->
<template>
  <a-checkbox :model-value @update:model-value="emit('update:modelValue', !!$event)">
    <span class="hidden">{{ ariaLabel }}</span>
  </a-checkbox>
</template>

<style scoped>
.hidden {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
