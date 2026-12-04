<script setup lang="ts">
import { OTabItem, OTabs } from "@oruga-ui/oruga-next";
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <o-tabs v-model="view">
    <o-tab-item label="Table" value="table" />
    <o-tab-item label="Board" value="board" />
    <o-tab-item label="Calendar" value="calendar" />
  </o-tabs>
  <p>Showing the {{ view }} view</p>
</template>
