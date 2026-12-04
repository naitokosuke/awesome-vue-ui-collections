<script setup lang="ts">
import { ref } from "vue";

const due = ref<number | null>(null);
</script>

<template>
  <n-date-picker v-model:value="due" type="date" />
  <p>Due: {{ due ? new Date(due).toLocaleDateString() : "none" }}</p>
</template>
