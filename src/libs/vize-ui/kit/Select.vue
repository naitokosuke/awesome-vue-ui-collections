<script setup lang="ts">
import { NativeSelect } from "@vizejs/ui/native-select";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- NativeSelect, as on the compare page: the browser's own popup, so nothing to portal. -->
<template>
  <NativeSelect
    class="hk-control hk-field"
    :model-value
    :options
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', String($event))"
  />
</template>
