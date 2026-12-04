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
  <var-select v-model="status" :options aria-label="Status" />
  <p>Status: {{ status }}</p>
</template>
