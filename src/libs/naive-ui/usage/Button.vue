<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <n-space>
    <n-button type="primary" @click="count++">Click</n-button>
    <n-button>Cancel</n-button>
    <n-button quaternary>Skip</n-button>
    <n-button secondary type="error">Delete</n-button>
    <n-button disabled>Disabled</n-button>
  </n-space>
  <p>Clicked {{ count }} times</p>
</template>
