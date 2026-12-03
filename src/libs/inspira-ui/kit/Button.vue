<script setup lang="ts">
import type { VNode } from "vue";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import type { KitButtonEmits, KitButtonProps, KitButtonSlots } from "../../../workspace/kit";

const { variant = "secondary" } = defineProps<KitButtonProps>();
const emit = defineEmits<KitButtonEmits>();
const slots = defineSlots<KitButtonSlots>();

// InteractiveHoverButton takes its label as a `text` prop (it shows it twice, for the hover slide).
const label = () =>
  (slots.default() as VNode[]).map((node) => (typeof node.children === "string" ? node.children : "")).join("");

const FANCY = "text-sm disabled:pointer-events-none disabled:opacity-50";
// Danger repaints the dot and the hover fill (both `bg-primary`) with the destructive red.
const DANGER = "[--primary:var(--destructive-foreground)] [--primary-foreground:white]";
const PLAIN =
  "inline-flex h-9 items-center justify-center rounded-full px-4 text-sm font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";
</script>

<!-- InteractiveHoverButton for the main and destructive actions; plain buttons in its shape for the rest. -->
<template>
  <InteractiveHoverButton
    v-if="variant === 'primary' || variant === 'danger'"
    :text="label()"
    :class="variant === 'danger' ? `${FANCY} ${DANGER}` : FANCY"
    :disabled
    :aria-label="ariaLabel"
    @click="emit('click')"
  />
  <button
    v-else
    type="button"
    :class="[PLAIN, variant === 'secondary' && 'bg-background border']"
    :disabled
    :aria-label="ariaLabel"
    @click="emit('click')"
  >
    <slot />
  </button>
</template>
