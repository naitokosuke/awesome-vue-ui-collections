<script setup lang="ts">
import { ref } from "vue";
import Tab from "../ui/Tab.vue";
import TabList from "../ui/TabList.vue";
import Tabs from "../ui/Tabs.vue";

const view = ref("table");
</script>

<template>
  <Tabs v-model:value="view">
    <TabList>
      <Tab value="table">Table</Tab>
      <Tab value="board">Board</Tab>
      <Tab value="calendar">Calendar</Tab>
    </TabList>
  </Tabs>
  <p class="mt-3">Showing the {{ view }} view</p>
</template>
