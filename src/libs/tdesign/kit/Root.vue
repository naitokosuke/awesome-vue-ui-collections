<script setup lang="ts">
import type { GlobalConfigProvider } from "tdesign-vue-next";
import enConfig from "tdesign-vue-next/es/locale/en_US";
import { useMountContext } from "../../mount";
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
const { overlay } = useMountContext();
// English (the default is Chinese: the date picker's placeholder and calendar), and popups and dialogs
// attached to the overlay host instead of <body>. Dark mode is the scope's `theme-mode` attribute.
// (en_US is typed readonly, which GlobalConfigProvider's mutable arrays reject.)
const globalConfig: GlobalConfigProvider = { ...(enConfig as unknown as GlobalConfigProvider), attach: () => overlay };
</script>

<template>
  <t-config-provider :global-config>
    <slot />
  </t-config-provider>
</template>
