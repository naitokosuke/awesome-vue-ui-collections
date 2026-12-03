<script setup lang="ts">
import { computed } from "vue";
import { useMountContext } from "../../mount";
import CurvedInput from "../ui/CurvedInput.vue";
import type { KitTextInputEmits, KitTextInputProps } from "../../../workspace/kit";

defineProps<KitTextInputProps>();
const emit = defineEmits<KitTextInputEmits>();
const { controls } = useMountContext();

const colors = computed(() => (controls.color ? { borderColor: controls.color, iconColor: controls.color } : {}));
</script>

<!--
  A shallow arc without its submit button or icon, to fit a toolbar. Its <form> submits on Enter
  (implicit submission), which is `submit`.
-->
<template>
  <CurvedInput
    :value="modelValue"
    :aria-label="ariaLabel"
    :placeholder
    type="text"
    :theme="controls.isDark ? 'dark' : 'light'"
    width="100%"
    :height="38"
    :bend="6"
    :font-size="14"
    shadow-size="sm"
    :show-button="false"
    :show-icon="false"
    v-bind="colors"
    @change="emit('update:modelValue', $event)"
    @submit="emit('submit')"
  />
</template>
