<script setup lang="ts">
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <v-tabs v-model="view">
    <v-tab value="table">Table</v-tab>
    <v-tab value="board">Board</v-tab>
    <v-tab value="calendar">Calendar</v-tab>
  </v-tabs>
  <p class="mt-3">Showing the {{ view }} view</p>
</template>
