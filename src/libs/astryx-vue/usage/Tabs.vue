<script setup lang="ts">
import { Tab, TabList } from "@astryx-vue/core/TabList";
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <TabList v-model:value="view" role="tablist">
    <Tab label="Table" value="table" />
    <Tab label="Board" value="board" />
    <Tab label="Calendar" value="calendar" />
  </TabList>
  <p>Showing the {{ view }} view</p>
</template>
