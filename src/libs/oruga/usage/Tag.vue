<script setup lang="ts">
import { OTag } from "@oruga-ui/oruga-next";
</script>

<template>
  <div class="row">
    <o-tag variant="secondary">Draft</o-tag>
    <o-tag variant="info">In review</o-tag>
    <o-tag variant="success">Done</o-tag>
    <o-tag variant="warning">Waiting</o-tag>
    <o-tag variant="danger">Blocked</o-tag>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
