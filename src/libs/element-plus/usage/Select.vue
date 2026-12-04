<script setup lang="ts">
import { ref } from "vue";

const status = ref("todo");
</script>

<template>
  <el-select v-model="status" aria-label="Status">
    <el-option label="To do" value="todo" />
    <el-option label="In progress" value="doing" />
    <el-option label="Done" value="done" />
  </el-select>
  <p>Status: {{ status }}</p>
</template>
