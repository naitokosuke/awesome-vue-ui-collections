<script setup lang="ts">
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();
</script>

<!-- Reka UI has no Button primitive. -->
<template>
  <button
    type="button"
    class="hk-control hk-button"
    :data-variant="variant"
    :disabled
    :aria-label="ariaLabel"
    @click="emit('click')"
  >
    <slot />
  </button>
</template>
