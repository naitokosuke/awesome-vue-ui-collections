<script setup lang="ts">
import { ref } from "vue";

const status = ref("todo");
</script>

<template>
  <a-select v-model="status" aria-label="Status">
    <a-option value="todo">To do</a-option>
    <a-option value="doing">In progress</a-option>
    <a-option value="done">Done</a-option>
  </a-select>
  <p>Status: {{ status }}</p>
</template>
