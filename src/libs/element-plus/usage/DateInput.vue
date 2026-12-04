<script setup lang="ts">
import { ref } from "vue";

const due = ref("");
</script>

<template>
  <el-date-picker v-model="due" aria-label="Due date" value-format="YYYY-MM-DD" />
  <p>Due: {{ due || "none" }}</p>
</template>
