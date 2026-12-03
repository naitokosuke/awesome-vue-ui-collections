<script setup lang="ts">
import { useMountContext } from "../../mount";
import type { KitRootSlots } from "../../../workspace/kit";

defineSlots<KitRootSlots>();
const { overlay } = useMountContext();
</script>

<!-- Dark mode is the scope's `dark` class (meta.ts darkAttrs), so UApp only needs the portal. -->
<template>
  <UApp :portal="overlay"><slot /></UApp>
</template>
