<script setup lang="ts">
import { BTab, BTabs } from "bootstrap-vue-next";
import { ref } from "vue";

const view = ref("table");
</script>

<!-- BTabs' v-model is the active tab's id. -->
<template>
  <BTabs v-model="view">
    <BTab id="table" title="Table" />
    <BTab id="board" title="Board" />
    <BTab id="calendar" title="Calendar" />
  </BTabs>
  <p>Showing the {{ view }} view</p>
</template>
