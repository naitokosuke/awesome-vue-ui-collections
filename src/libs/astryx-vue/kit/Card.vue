<script setup lang="ts">
import { Card } from "@astryx-vue/core/Card";
import type { KitCardSlots } from "../../kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <Card :padding="3"><slot /></Card>
</template>
