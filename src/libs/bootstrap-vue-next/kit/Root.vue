<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
const { controls } = useMountContext();
</script>

<!-- Bootstrap's `[data-bs-theme]` rules only apply to descendants of the scope, so a wrapper gets it. -->
<template>
  <div :data-bs-theme="controls.isDark ? 'dark' : 'light'" style="color: var(--bs-body-color)">
    <slot />
  </div>
</template>
