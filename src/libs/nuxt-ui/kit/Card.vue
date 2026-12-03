<script setup lang="ts">
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <UCard :ui="{ body: 'p-3 sm:p-3' }"><slot /></UCard>
</template>
