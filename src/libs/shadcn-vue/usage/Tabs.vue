<script setup lang="ts">
import { ref } from "vue";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";

const view = ref("table");
</script>

<template>
  <Tabs v-model="view">
    <TabsList>
      <TabsTrigger value="table">Table</TabsTrigger>
      <TabsTrigger value="board">Board</TabsTrigger>
      <TabsTrigger value="calendar">Calendar</TabsTrigger>
    </TabsList>
  </Tabs>
  <p class="mt-3">Showing the {{ view }} view</p>
</template>
