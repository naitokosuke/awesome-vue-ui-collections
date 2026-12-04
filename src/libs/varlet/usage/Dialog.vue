<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <var-button type="primary" @click="open = true">Edit task</var-button>
  <p>Task: {{ title }}</p>
  <var-dialog v-model:show="open" confirm-button-text="Done" title="Edit task" :cancel-button="false">
    <var-input v-model="title" placeholder="Title" />
  </var-dialog>
</template>
