<script setup lang="ts">
import { computed, ref } from "vue";
import DemoCells from "../DemoCells.vue";
import { useMountContext } from "../mount";
import NotProvided from "../NotProvided.vue";
import CurvedInput from "./ui/CurvedInput.vue";
import OptionWheel from "./ui/OptionWheel.vue";
import SpecularButton from "./ui/SpecularButton.vue";

const { controls } = useMountContext();
const size = computed(() => (({ small: "sm", medium: "md", large: "lg" }) as const)[controls.size]);
// Vue Bits is designed on dark backgrounds; in light mode the colors are inverted to stay readable.
// The primary color, when picked, goes to each component's accent: the button's highlight line,
// the input's border and icon, and the wheel's selected item.
const button = computed(() => ({
  ...(controls.isDark ? {} : { textColor: "#18181b", lineColor: "#18181b", baseColor: "#a1a1aa" }),
  ...(controls.color && { lineColor: controls.color }),
}));
const input = computed(() => (controls.color ? { borderColor: controls.color, iconColor: controls.color } : {}));
const wheel = computed(() => ({
  ...(controls.isDark
    ? { textColor: "#71717a", activeColor: "#fafafa" }
    : { textColor: "#a1a1aa", activeColor: "#18181b" }),
  ...(controls.color && { activeColor: controls.color }),
}));

const fruits = ["Apple", "Banana", "Cherry"];
const name = ref("");
</script>

<template>
  <DemoCells>
    <template #button="{ disabled }">
      <SpecularButton :size v-bind="button" :disabled>{{ controls.label }}</SpecularButton>
    </template>

    <!-- CurvedInput has no disabled state. Kept shallow (and without its submit button) to fit the row. -->
    <template #input>
      <CurvedInput
        :value="name"
        aria-label="Name"
        name="name"
        placeholder="Name"
        type="text"
        :theme="controls.isDark ? 'dark' : 'light'"
        width="100%"
        :height="44"
        :bend="10"
        :font-size="14"
        shadow-size="sm"
        :show-button="false"
        v-bind="input"
        @change="name = $event"
      />
    </template>

    <!-- A scroll/drag wheel in place of a dropdown; it fills its parent's height. -->
    <template #select>
      <div class="wheel">
        <OptionWheel :items="fruits" :default-selected="0" :font-size="1" :inset="16" :tilt="12" v-bind="wheel" />
      </div>
    </template>

    <template #switch>
      <NotProvided note="No switch component" />
    </template>

    <template #dialog>
      <NotProvided note="No dialog component" />
    </template>
  </DemoCells>
</template>

<style scoped>
.wheel {
  width: 100%;
  /* Fits the select row's fixed height (Shell's ROW_HEIGHTS) with the 16px padding. */
  height: 56px;
}
</style>
