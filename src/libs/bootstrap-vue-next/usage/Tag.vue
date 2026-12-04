<script setup lang="ts">
import { BBadge } from "bootstrap-vue-next";
</script>

<template>
  <div class="d-flex flex-wrap gap-2">
    <BBadge variant="secondary">Draft</BBadge>
    <BBadge variant="primary">In review</BBadge>
    <BBadge variant="success">Done</BBadge>
    <BBadge variant="warning">Waiting</BBadge>
    <BBadge variant="danger">Blocked</BBadge>
  </div>
</template>
