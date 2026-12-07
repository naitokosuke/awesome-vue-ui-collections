<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitRootSlots } from "../../kit";

defineSlots<KitRootSlots>();
const { controls } = useMountContext();
</script>

<template>
  <v-theme-provider :theme="controls.isDark ? 'dark' : 'light'" with-background>
    <slot />
  </v-theme-provider>
</template>
