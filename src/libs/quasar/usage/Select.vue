<script setup lang="ts">
import { QSelect } from "quasar";
import { ref } from "vue";

const status = ref("todo");
const options = [
  { label: "To do", value: "todo" },
  { label: "In progress", value: "doing" },
  { label: "Done", value: "done" },
];
</script>

<template>
  <q-select v-model="status" :options aria-label="Status" emit-value map-options />
  <p class="q-mt-md">Status: {{ status }}</p>
</template>
