<script setup lang="ts">
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <t-tabs v-model="view">
    <t-tab-panel label="Table" value="table" />
    <t-tab-panel label="Board" value="board" />
    <t-tab-panel label="Calendar" value="calendar" />
  </t-tabs>
  <p>Showing the {{ view }} view</p>
</template>
