<script setup lang="ts">
import { BButton, BFormInput, BModal } from "bootstrap-vue-next";
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <BButton variant="primary" @click="open = true">Edit task</BButton>
  <p>Task: {{ title }}</p>
  <BModal v-model="open" ok-only ok-title="Done" title="Edit task">
    <BFormInput v-model="title" aria-label="Title" />
  </BModal>
</template>
