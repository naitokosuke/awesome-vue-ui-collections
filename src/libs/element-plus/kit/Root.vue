<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- Dark mode is the scope's `dark` class (meta.darkAttrs), which theme-chalk's dark vars read. -->
<template>
  <el-config-provider>
    <slot />
  </el-config-provider>
</template>
