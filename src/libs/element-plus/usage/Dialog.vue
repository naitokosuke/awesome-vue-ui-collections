<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <el-button type="primary" @click="open = true">Edit task</el-button>
  <p>Task: {{ title }}</p>
  <el-dialog v-model="open" title="Edit task">
    <el-input v-model="title" aria-label="Title" />
    <template #footer>
      <el-button @click="open = false">Done</el-button>
    </template>
  </el-dialog>
</template>
