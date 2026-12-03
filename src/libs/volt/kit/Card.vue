<script setup lang="ts">
import Card from "../ui/Card.vue";
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <Card :pt="{ body: 'p-3' }">
    <template #content><slot /></template>
  </Card>
</template>
