<script setup lang="ts">
import { Button } from "@vuetify/v0";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();
</script>

<template>
  <Button.Root
    class="hk-control hk-button"
    :data-variant="variant"
    :disabled
    :aria-label="ariaLabel"
    @click="emit('click')"
  >
    <slot />
  </Button.Root>
</template>
