<script setup lang="ts">
import { ref } from "vue";

const status = ref("todo");
const items = [
  { title: "To do", value: "todo" },
  { title: "In progress", value: "doing" },
  { title: "Done", value: "done" },
];
</script>

<template>
  <v-select v-model="status" :items aria-label="Status" />
  <p>Status: {{ status }}</p>
</template>
