<script setup lang="ts">
import { OButton, ODialog, OInput } from "@oruga-ui/oruga-next";
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <o-button variant="primary" @click="open = true">Edit task</o-button>
  <p>Task: {{ title }}</p>
  <o-dialog v-model:active="open" title="Edit task">
    <o-input v-model="title" aria-label="Title" />
    <template #footer>
      <o-button @click="open = false">Done</o-button>
    </template>
  </o-dialog>
</template>
