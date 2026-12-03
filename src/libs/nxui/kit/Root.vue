<script setup lang="ts">
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
</script>

<!-- nxui has no provider; dark mode is the `.dark` class on the scope element (its `dark:` variant). -->
<template>
  <div>
    <slot />
  </div>
</template>
