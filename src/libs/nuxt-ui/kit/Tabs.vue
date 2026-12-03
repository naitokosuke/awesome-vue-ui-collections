<script setup lang="ts">
import type { KitTabsEmits, KitTabsProps } from "../../../workspace/kit";

defineProps<KitTabsProps>();
const emit = defineEmits<KitTabsEmits>();
</script>

<template>
  <UTabs
    :model-value
    :items
    :content="false"
    :aria-label="ariaLabel"
    variant="link"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
