<script setup lang="ts">
import { ConfigProvider } from "reka-ui";
import { useMountContext } from "../../mount";
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
const { overlay } = useMountContext();
</script>

<!-- teleport-to: every portalled primitive renders into the overlay host (see ../Demos.vue). -->
<template>
  <ConfigProvider :teleport-to="overlay" :scroll-body="false">
    <div class="hk-root"><slot /></div>
  </ConfigProvider>
</template>
