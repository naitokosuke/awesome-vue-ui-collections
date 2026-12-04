<script setup lang="ts">
import { OSelect } from "@oruga-ui/oruga-next";
import { ref } from "vue";

const status = ref("todo");
const options = [
  { value: "todo", label: "To do" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
];
</script>

<template>
  <o-select v-model="status" :options aria-label="Status" />
  <p>Status: {{ status }}</p>
</template>
