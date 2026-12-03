<script setup lang="ts">
import { Locale } from "@varlet/ui";
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
// Varlet defaults to Chinese (the date picker's months and weekdays).
const messages = { "en-US": Locale.enUS };
</script>

<!-- StyleProvider would write the theme to :root: dark mode and the primary are vars on the scope (../index.ts). -->
<template>
  <var-locale-provider locale="en-US" :messages style="color: var(--color-text)">
    <slot />
  </var-locale-provider>
</template>
