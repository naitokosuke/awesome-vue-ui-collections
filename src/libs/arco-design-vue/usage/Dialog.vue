<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <a-button type="primary" @click="open = true">Edit task</a-button>
  <p>Task: {{ title }}</p>
  <a-modal v-model:visible="open" title="Edit task">
    <a-input v-model="title" :input-attrs="{ 'aria-label': 'Title' }" />
    <template #footer>
      <a-button @click="open = false">Done</a-button>
    </template>
  </a-modal>
</template>
