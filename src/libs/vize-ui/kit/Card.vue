<script setup lang="ts">
import { Card } from "@vizejs/ui/card";
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <Card as="div" class="hk-card"><slot /></Card>
</template>
