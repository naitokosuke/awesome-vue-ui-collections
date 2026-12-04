<script setup lang="ts">
import { ref } from "vue";

const due = ref<string>();
</script>

<template>
  <a-date-picker v-model="due" value-format="YYYY-MM-DD" :input-props="{ 'aria-label': 'Due date' }" />
  <p>Due: {{ due || "none" }}</p>
</template>
