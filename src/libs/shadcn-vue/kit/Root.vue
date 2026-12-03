<script setup lang="ts">
import { ConfigProvider } from "reka-ui";
import { useMountContext } from "../../mount";
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
const { overlay } = useMountContext();
</script>

<!--
  As in Demos.vue: Reka's portals render into the overlay host; scroll-body=false drops the scrollbar
  padding. Dark mode is the scope's `dark` class (meta.ts darkAttrs).
-->
<template>
  <ConfigProvider :teleport-to="overlay" :scroll-body="false">
    <div class="text-foreground"><slot /></div>
  </ConfigProvider>
</template>
