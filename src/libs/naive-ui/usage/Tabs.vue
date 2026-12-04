<script setup lang="ts">
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <n-tabs v-model:value="view">
    <n-tab name="table">Table</n-tab>
    <n-tab name="board">Board</n-tab>
    <n-tab name="calendar">Calendar</n-tab>
  </n-tabs>
  <p>Showing the {{ view }} view</p>
</template>
