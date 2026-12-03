<script setup lang="ts">
import { darkTheme, type GlobalThemeOverrides } from "naive-ui";
import { computed } from "vue";
import { shade, tint } from "../../color";
import { useMountContext } from "../../mount";
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
const { controls } = useMountContext();

// Same as Demos.vue: Naive's dark theme pairs a light primary with dark text.
const themeOverrides = computed<GlobalThemeOverrides | null>(() => {
  if (!controls.color) return null;
  const primary = controls.isDark ? tint(controls.color, 0.35) : controls.color;
  return {
    common: {
      primaryColor: primary,
      primaryColorHover: tint(primary, 0.15),
      primaryColorPressed: shade(primary, 0.15),
      primaryColorSuppl: controls.isDark ? shade(primary, 0.35) : tint(primary, 0.15),
    },
  };
});
</script>

<template>
  <n-config-provider
    :theme="controls.isDark ? darkTheme : null"
    :theme-overrides="themeOverrides"
    preflight-style-disabled
  >
    <slot />
  </n-config-provider>
</template>
