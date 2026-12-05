<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <a-space wrap>
    <a-button type="primary" @click="count++">Click</a-button>
    <a-button>Cancel</a-button>
    <a-button type="text">Skip</a-button>
    <a-button status="danger">Delete</a-button>
    <a-button disabled>Disabled</a-button>
  </a-space>
  <p>Clicked {{ count }} times</p>
</template>
