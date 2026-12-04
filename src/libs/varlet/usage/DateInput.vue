<script setup lang="ts">
import { ref } from "vue";

const due = ref("");
</script>

<template>
  <var-date-input v-model="due" placeholder="Due date" value-format="YYYY-MM-DD" />
  <p>Due: {{ due || "none" }}</p>
</template>
