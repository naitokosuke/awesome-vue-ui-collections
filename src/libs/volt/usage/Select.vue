<script setup lang="ts">
import { ref } from "vue";
import Select from "../ui/Select.vue";

const status = ref("todo");
const statuses = [
  { label: "To do", value: "todo" },
  { label: "In progress", value: "doing" },
  { label: "Done", value: "done" },
];
</script>

<template>
  <Select v-model="status" :options="statuses" aria-label="Status" option-label="label" option-value="value" />
  <p class="mt-3">Status: {{ status }}</p>
</template>
