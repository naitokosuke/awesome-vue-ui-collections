<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- Vue Bits has no provider or theme: a plain wrapper. -->
<template>
  <div>
    <slot />
  </div>
</template>
