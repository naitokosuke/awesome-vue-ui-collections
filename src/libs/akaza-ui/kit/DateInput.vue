<script setup lang="ts">
import { Input } from "akaza-ui";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!--
  Akaza UI's DateField takes @internationalized/date values, a package this project doesn't depend
  on, so its Input with type="date" it is.
-->
<template>
  <Input
    class="hk-control hk-field"
    type="date"
    :model-value
    :aria-label="ariaLabel"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
