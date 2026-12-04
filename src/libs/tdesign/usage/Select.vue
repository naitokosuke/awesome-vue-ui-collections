<script setup lang="ts">
import { ref } from "vue";

const status = ref("todo");
</script>

<template>
  <t-select v-model="status" aria-label="Status">
    <t-option label="To do" value="todo" />
    <t-option label="In progress" value="doing" />
    <t-option label="Done" value="done" />
  </t-select>
  <p>Status: {{ status }}</p>
</template>
