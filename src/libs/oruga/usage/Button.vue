<script setup lang="ts">
import { OButton } from "@oruga-ui/oruga-next";
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <div class="row">
    <o-button variant="primary" @click="count++">Click</o-button>
    <o-button>Cancel</o-button>
    <o-button class="text">Skip</o-button>
    <o-button variant="danger">Delete</o-button>
    <o-button disabled>Disabled</o-button>
  </div>
  <p>Clicked {{ count }} times</p>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
/* Oruga has no text-only button. */
.text {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
}
</style>
