<script setup lang="ts">
import { computed } from "vue";
import { useMountContext } from "../../mount";
import { GlideSelect } from "../ui/glide-select";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { controls } = useMountContext();

// As in Demos.vue: its dark palette by default, the light zinc counterparts in light mode, and the
// primary color, when picked, on the check mark.
const colors = computed(() => ({
  ...(controls.isDark
    ? {}
    : { surfaceColor: "#f4f4f5", highlightColor: "#e4e4e7", textColor: "#18181b", accentColor: "#18181b" }),
  ...(controls.color && { accentColor: controls.color }),
}));
</script>

<!-- Its menu isn't teleported (GlideSelect has no option for it): it opens in place, below or above. -->
<template>
  <GlideSelect
    :model-value
    :options
    :aria-label="ariaLabel"
    size="md"
    v-bind="colors"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
