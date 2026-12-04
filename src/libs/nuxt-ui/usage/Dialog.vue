<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <UModal v-model:open="open" title="Edit task">
    <UButton>Edit task</UButton>
    <template #body>
      <UInput v-model="title" aria-label="Title" />
    </template>
    <template #footer>
      <UButton @click="open = false">Done</UButton>
    </template>
  </UModal>
  <p class="mt-3">Task: {{ title }}</p>
</template>
