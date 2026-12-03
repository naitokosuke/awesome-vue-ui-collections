<script setup lang="ts">
import { Button } from "@ui-sdk/vue/button";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();
</script>

<template>
  <Button class="hk-control hk-button" :data-variant="variant" :disabled :aria-label="ariaLabel" @click="emit('click')">
    <slot />
  </Button>
</template>
