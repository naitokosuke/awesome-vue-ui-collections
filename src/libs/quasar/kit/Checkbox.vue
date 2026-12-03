<script setup lang="ts">
import { QCheckbox } from "quasar";
import { useMountContext } from "../../mount";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
const { controls } = useMountContext();
</script>

<template>
  <q-checkbox
    :model-value
    :aria-label="ariaLabel"
    dense
    :dark="controls.isDark"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
