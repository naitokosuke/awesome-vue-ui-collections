<script setup lang="ts">
import { Selector } from "@astryx-vue/core/Selector";
import { ref } from "vue";

const status = ref<string | number | null>("todo");
const options = [
  { label: "To do", value: "todo" },
  { label: "In progress", value: "doing" },
  { label: "Done", value: "done" },
];
</script>

<template>
  <Selector v-model="status" label="Status" :options />
  <p>Status: {{ status }}</p>
</template>
