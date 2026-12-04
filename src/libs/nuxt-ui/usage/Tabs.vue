<script setup lang="ts">
import { ref } from "vue";

const view = ref("table");
const items = [
  { label: "Table", value: "table" },
  { label: "Board", value: "board" },
  { label: "Calendar", value: "calendar" },
];
</script>

<template>
  <UTabs v-model="view" :items :content="false" />
  <p class="mt-3">Showing the {{ view }} view</p>
</template>
