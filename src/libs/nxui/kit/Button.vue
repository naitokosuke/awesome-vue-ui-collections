<script setup lang="ts">
import { computed } from "vue";
import { wantsDarkText } from "../../color";
import { useMountContext } from "../../mount";
import { ShimmerButton } from "../ui/shimmer-button";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
defineSlots<KitButtonSlots>();
const { controls } = useMountContext();

const RED = "#dc2626";
// As in Demos.vue: black on light and white on dark, or the picked primary color with text that reads on it.
const background = computed(() => (variant === "danger" ? RED : controls.color));
const shimmerClass = computed(() => {
  const text = background.value
    ? wantsDarkText(background.value)
      ? "text-black dark:text-black"
      : "text-white dark:text-white"
    : "";
  return `h-9 px-4 text-sm ${text} disabled:pointer-events-none disabled:opacity-50`;
});

const PLAIN = {
  secondary:
    "border border-zinc-200 bg-white hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800",
  ghost:
    "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50",
};
</script>

<!-- ShimmerButton for the main and destructive actions; plain buttons in nxui's zinc look for the rest. -->
<template>
  <ShimmerButton
    v-if="variant === 'primary' || variant === 'danger'"
    :dark="controls.isDark"
    v-bind="background ? { background } : {}"
    :class="shimmerClass"
    :disabled
    :aria-label="ariaLabel"
    @click="emit('click')"
  >
    <slot />
  </ShimmerButton>
  <button
    v-else
    type="button"
    class="inline-flex h-9 items-center justify-center rounded-lg px-3 text-sm font-medium transition-all focus-visible:ring-1 focus-visible:ring-zinc-900 focus-visible:outline-none active:scale-95 disabled:pointer-events-none disabled:opacity-50 dark:focus-visible:ring-zinc-100"
    :class="PLAIN[variant]"
    :disabled
    :aria-label="ariaLabel"
    @click="emit('click')"
  >
    <slot />
  </button>
</template>
