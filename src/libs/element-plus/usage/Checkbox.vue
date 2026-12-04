<script setup lang="ts">
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <el-checkbox v-model="done" label="Write the docs" />
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>
