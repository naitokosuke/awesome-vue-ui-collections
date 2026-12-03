<script setup lang="ts">
import { QInput } from "quasar";
import { useMountContext } from "../../mount";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
const { controls } = useMountContext();
</script>

<template>
  <q-input
    :model-value
    :placeholder
    :aria-label="ariaLabel"
    dense
    outlined
    :dark="controls.isDark"
    @update:model-value="emit('update:modelValue', String($event ?? ''))"
    @keydown.enter="emit('submit')"
  />
</template>
