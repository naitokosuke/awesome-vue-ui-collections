<script setup lang="ts">
import { ref } from "vue";

const status = ref("todo");
const options = [
  { label: "To do", value: "todo" },
  { label: "In progress", value: "doing" },
  { label: "Done", value: "done" },
];
</script>

<template>
  <n-select v-model:value="status" :options />
  <p>Status: {{ status }}</p>
</template>
