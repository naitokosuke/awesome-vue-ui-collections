<script setup lang="ts">
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- body-lock / outside-pointer-events would set overflow and pointer-events on <body> (as in Demos.vue). -->
<template>
  <USelect
    :model-value
    :items="options"
    :aria-label="ariaLabel"
    :content="{ bodyLock: false, disableOutsidePointerEvents: false }"
    class="w-full"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
