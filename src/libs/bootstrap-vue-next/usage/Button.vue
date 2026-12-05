<script setup lang="ts">
import { BButton } from "bootstrap-vue-next";
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <div class="d-flex flex-wrap gap-2">
    <BButton variant="primary" @click="count++">Click</BButton>
    <BButton>Cancel</BButton>
    <BButton variant="link">Skip</BButton>
    <BButton variant="danger">Delete</BButton>
    <BButton disabled>Disabled</BButton>
  </div>
  <p>Clicked {{ count }} times</p>
</template>
