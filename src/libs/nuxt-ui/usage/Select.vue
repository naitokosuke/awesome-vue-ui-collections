<script setup lang="ts">
import { ref } from "vue";

const status = ref("todo");
const items = [
  { label: "To do", value: "todo" },
  { label: "In progress", value: "doing" },
  { label: "Done", value: "done" },
];
</script>

<template>
  <USelect v-model="status" :items aria-label="Status" />
  <p class="mt-3">Status: {{ status }}</p>
</template>
