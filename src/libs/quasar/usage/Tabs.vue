<script setup lang="ts">
import { QTab, QTabs } from "quasar";
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <q-tabs v-model="view">
    <q-tab label="Table" name="table" />
    <q-tab label="Board" name="board" />
    <q-tab label="Calendar" name="calendar" />
  </q-tabs>
  <p class="q-mt-md">Showing the {{ view }} view</p>
</template>
