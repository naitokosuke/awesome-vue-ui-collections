<script setup lang="ts">
import { BFormSelect } from "bootstrap-vue-next";
import { ref } from "vue";

const status = ref("todo");
const options = [
  { value: "todo", text: "To do" },
  { value: "doing", text: "In progress" },
  { value: "done", text: "Done" },
];
</script>

<template>
  <BFormSelect v-model="status" :options aria-label="Status" />
  <p>Status: {{ status }}</p>
</template>
