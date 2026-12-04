<script setup lang="ts">
import { ref } from "vue";

const due = ref("");
</script>

<template>
  <t-date-picker v-model="due" aria-label="Due date" />
  <p>Due: {{ due || "none" }}</p>
</template>
