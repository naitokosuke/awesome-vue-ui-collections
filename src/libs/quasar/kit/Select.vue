<script setup lang="ts">
import { QSelect } from "quasar";
import { useMountContext } from "../../mount";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { controls } = useMountContext();
</script>

<!-- the menu is portaled to <body>; index.ts moves it into the overlay host -->
<template>
  <q-select
    :model-value
    :options
    behavior="menu"
    emit-value
    map-options
    :aria-label="ariaLabel"
    dense
    options-dense
    outlined
    :dark="controls.isDark"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
