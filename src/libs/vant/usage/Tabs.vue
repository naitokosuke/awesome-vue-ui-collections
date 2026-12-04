<script setup lang="ts">
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <van-tabs v-model:active="view">
    <van-tab name="table" title="Table" />
    <van-tab name="board" title="Board" />
    <van-tab name="calendar" title="Calendar" />
  </van-tabs>
  <p>Showing the {{ view }} view</p>
</template>
