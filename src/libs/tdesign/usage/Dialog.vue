<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <t-button theme="primary" @click="open = true">Edit task</t-button>
  <p>Task: {{ title }}</p>
  <t-dialog v-model:visible="open" header="Edit task">
    <t-input v-model="title" aria-label="Title" />
    <template #footer>
      <t-button @click="open = false">Done</t-button>
    </template>
  </t-dialog>
</template>
