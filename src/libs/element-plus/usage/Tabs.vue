<script setup lang="ts">
import { ref } from "vue";

const view = ref("table");
</script>

<template>
  <el-tabs v-model="view">
    <el-tab-pane label="Table" name="table" />
    <el-tab-pane label="Board" name="board" />
    <el-tab-pane label="Calendar" name="calendar" />
  </el-tabs>
  <p>Showing the {{ view }} view</p>
</template>
