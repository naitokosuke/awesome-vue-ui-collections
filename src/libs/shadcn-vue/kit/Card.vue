<script setup lang="ts">
import { Card, CardContent } from "../ui/card";
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <Card class="py-3">
    <CardContent class="px-3"><slot /></CardContent>
  </Card>
</template>
