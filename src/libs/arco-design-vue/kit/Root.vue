<script setup lang="ts">
import enUS from "@arco-design/web-vue/es/locale/lang/en-us";
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- Arco defaults to zh-CN. Dark mode is the scope's `arco-theme="dark"` (meta.darkAttrs). -->
<template>
  <a-config-provider :locale="enUS">
    <slot />
  </a-config-provider>
</template>
