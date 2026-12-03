<script setup lang="ts">
import { ConfigProvider } from "reka-ui";
import { useMountContext } from "../../mount";
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
const { overlay } = useMountContext();
</script>

<!-- As in Demos.vue: Reka's portals (SelectContent, DialogContent) render into the overlay host, and scroll-body=false leaves <body> alone. -->
<template>
  <ConfigProvider :teleport-to="overlay" :scroll-body="false">
    <slot />
  </ConfigProvider>
</template>
