<script setup lang="ts">
import type { KitCardSlots } from "../../kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <a-card hoverable size="small"><slot /></a-card>
</template>
