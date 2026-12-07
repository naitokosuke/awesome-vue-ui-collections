<script setup lang="ts">
import type { KitCardSlots } from "../../kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <n-card hoverable size="small"><slot /></n-card>
</template>
