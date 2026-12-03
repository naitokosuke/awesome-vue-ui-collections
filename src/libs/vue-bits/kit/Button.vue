<script setup lang="ts">
import { computed } from "vue";
import { useMountContext } from "../../mount";
import SpecularButton from "../ui/SpecularButton.vue";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();
const { controls } = useMountContext();

const RED = "#ef4444";
// As in Demos.vue: inverted on light backgrounds, and the primary color, when picked, on the
// highlight line; danger gets a red line and text.
const colors = computed(() => ({
  ...(controls.isDark ? {} : { textColor: "#18181b", lineColor: "#18181b", baseColor: "#a1a1aa" }),
  ...(controls.color && { lineColor: controls.color }),
  ...(variant === "danger" && { textColor: RED, lineColor: RED }),
}));

const PLAIN = {
  secondary: "border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800",
  ghost:
    "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
};
</script>

<!--
  SpecularButton (a WebGL canvas each) for the main and destructive actions only, which are few at a
  time; plain buttons in its shape for the rest.
-->
<template>
  <SpecularButton
    v-if="variant === 'primary' || variant === 'danger'"
    size="sm"
    v-bind="colors"
    :disabled
    :aria-label="ariaLabel"
    @click="emit('click')"
  >
    <slot />
  </SpecularButton>
  <button
    v-else
    type="button"
    class="inline-flex items-center justify-center rounded-[18px] px-[22px] py-[10px] text-[0.85rem] leading-none font-medium transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-[3px] active:scale-[0.97] disabled:opacity-55"
    :class="PLAIN[variant]"
    :disabled
    :aria-label="ariaLabel"
    @click="emit('click')"
  >
    <slot />
  </button>
</template>
