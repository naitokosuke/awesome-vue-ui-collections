<script setup lang="ts">
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <var-tabs v-model:active="view">
    <var-tab name="table">Table</var-tab>
    <var-tab name="board">Board</var-tab>
    <var-tab name="calendar">Calendar</var-tab>
  </var-tabs>
  <p>Showing the {{ view }} view</p>
</template>
