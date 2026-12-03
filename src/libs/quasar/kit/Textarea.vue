<script setup lang="ts">
import { QInput } from "quasar";
import { useMountContext } from "../../mount";
import type { KitTextareaEmits, KitTextareaProps } from "../../../workspace/kit";

defineProps<KitTextareaProps>();
const emit = defineEmits<KitTextareaEmits>();
const { controls } = useMountContext();
</script>

<template>
  <q-input
    :model-value
    type="textarea"
    :placeholder
    :aria-label="ariaLabel"
    autogrow
    dense
    outlined
    :dark="controls.isDark"
    @update:model-value="emit('update:modelValue', String($event ?? ''))"
  />
</template>
