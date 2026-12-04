<script setup lang="ts">
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <a-tabs v-model:active-key="view">
    <a-tab-pane key="table" title="Table" />
    <a-tab-pane key="board" title="Board" />
    <a-tab-pane key="calendar" title="Calendar" />
  </a-tabs>
  <p>Showing the {{ view }} view</p>
</template>
