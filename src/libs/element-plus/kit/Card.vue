<script setup lang="ts">
import type { KitCardSlots } from "../../kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <el-card shadow="hover"><slot /></el-card>
</template>
