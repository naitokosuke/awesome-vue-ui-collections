<script setup lang="ts">
import { ref } from "vue";

const due = ref<Date | null>(null);
</script>

<template>
  <v-date-input v-model="due" aria-label="Due date" />
  <p>Due: {{ due?.toLocaleDateString() || "none" }}</p>
</template>
