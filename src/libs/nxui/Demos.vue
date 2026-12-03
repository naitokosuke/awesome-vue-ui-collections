<script setup lang="ts">
import { computed, ref } from "vue";
import { wantsDarkText } from "../color";
import DemoCells from "../DemoCells.vue";
import { useMountContext } from "../mount";
import { AuthModal } from "./ui/auth-modal";
import { GlideSelect } from "./ui/glide-select";
import { ScrubInput } from "./ui/scrub-input";
import { ShimmerButton } from "./ui/shimmer-button";
import { SquishSwitch } from "./ui/squish-switch";

const { controls, overlay } = useMountContext();

// ShimmerButton and ScrubInput have no size prop: scale them through their `class` prop.
const buttonSize = computed(
  () => (({ small: "h-9 px-4 text-xs", medium: "h-11 text-sm", large: "h-12 px-7 text-base" }) as const)[controls.size],
);
const inputSize = computed(() => (({ small: "h-10", medium: "h-12", large: "h-14" }) as const)[controls.size]);
const selectSize = computed(() => (({ small: "sm", medium: "md", large: "lg" }) as const)[controls.size]);
const switchSize = computed(
  () =>
    ({
      small: { width: 56, height: 28, radius: 14 },
      medium: { width: 76, height: 38, radius: 19 },
      large: { width: 92, height: 46, radius: 23 },
    })[controls.size],
);

// ShimmerButton is black on light and white on dark; a picked primary color becomes its background,
// with whichever text reads on it (its own text flips to black in dark mode).
const button = computed(() =>
  controls.color ? { dark: controls.isDark, background: controls.color } : { dark: controls.isDark },
);
const buttonText = computed(() => {
  if (!controls.color) return "";
  return wantsDarkText(controls.color) ? "text-black dark:text-black" : "text-white dark:text-white";
});
// ShimmerButton has no disabled styling; the attribute falls through to its <button>.
const buttonClass = computed(
  () => `${buttonSize.value} ${buttonText.value} disabled:pointer-events-none disabled:opacity-50`,
);

// GlideSelect and SquishSwitch default to a dark palette; light mode gets the light zinc
// counterparts. The primary color, when picked, goes to the select's check mark and the switch's
// track while on.
const select = computed(() => ({
  ...(controls.isDark
    ? {}
    : { surfaceColor: "#f4f4f5", highlightColor: "#e4e4e7", textColor: "#18181b", accentColor: "#18181b" }),
  ...(controls.color && { accentColor: controls.color }),
}));
const toggle = computed(() => ({
  ...(controls.isDark ? {} : { trackColor: "#e4e4e7", trackOnColor: "#18181b" }),
  ...(controls.color && { trackOnColor: controls.color }),
}));

const fruits = ["Apple", "Banana", "Cherry"];
const volume = ref(40);
const fruit = ref<string>();
const on = ref(false);
const open = ref(false);
</script>

<template>
  <DemoCells>
    <template #button="{ disabled }">
      <ShimmerButton v-bind="button" :class="buttonClass" :disabled>
        {{ controls.label }}
      </ShimmerButton>
    </template>

    <!-- A number scrubber (drag to set), nxui's only input besides CurvedInput, which Vue Bits already shows. It has no disabled state. -->
    <template #input="{ disabled }">
      <ScrubInput
        v-model="volume"
        label="Volume"
        :class="[inputSize, 'w-full max-w-70', disabled && 'pointer-events-none opacity-50'].filter(Boolean).join(' ')"
        :aria-disabled="disabled || undefined"
      />
    </template>

    <!-- Its menu isn't teleported: it opens upward, over the row above, since the next row's cells would cover it. -->
    <template #select="{ disabled }">
      <GlideSelect
        v-model="fruit"
        :options="fruits"
        aria-label="Fruit"
        placeholder="Fruit"
        placement="top"
        :size="selectSize"
        :disabled
        v-bind="select"
      />
    </template>

    <template #switch="{ disabled }">
      <SquishSwitch v-model="on" label="Airplane mode" :disabled v-bind="{ ...switchSize, ...toggle }" />
    </template>

    <!-- teleport-to: the modal renders into the overlay host (default: body). -->
    <template #dialog="{ disabled }">
      <ShimmerButton v-bind="button" :class="buttonClass" :disabled @click="open = true">
        Open dialog
      </ShimmerButton>
      <AuthModal v-model:open="open" :teleport-to="overlay">
        <p class="mt-4 text-center text-xs text-zinc-400">This dialog is teleported into the nxui overlay host.</p>
      </AuthModal>
    </template>
  </DemoCells>
</template>
