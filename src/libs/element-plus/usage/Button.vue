<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <el-space wrap>
    <el-button type="primary" @click="count++">Click</el-button>
    <el-button>Cancel</el-button>
    <el-button text>Skip</el-button>
    <el-button text type="danger">Delete</el-button>
    <el-button disabled>Disabled</el-button>
  </el-space>
  <p>Clicked {{ count }} times</p>
</template>
