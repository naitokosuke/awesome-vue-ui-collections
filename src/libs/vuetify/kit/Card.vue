<script setup lang="ts">
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <v-card elevation="1" variant="elevated">
    <v-card-text><slot /></v-card-text>
  </v-card>
</template>
