<script setup lang="ts">
import type { KitCardSlots } from "../../kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <t-card hover-shadow size="small"><slot /></t-card>
</template>
