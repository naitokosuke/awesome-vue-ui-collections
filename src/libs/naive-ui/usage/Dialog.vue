<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <n-button type="primary" @click="open = true">Edit task</n-button>
  <p>Task: {{ title }}</p>
  <n-modal v-model:show="open" preset="card" style="width: 480px" title="Edit task">
    <n-input v-model:value="title" :input-props="{ 'aria-label': 'Title' }" />
    <template #footer>
      <n-button @click="open = false">Done</n-button>
    </template>
  </n-modal>
</template>
