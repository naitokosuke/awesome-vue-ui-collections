<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <van-button type="primary" @click="open = true">Edit task</van-button>
  <p>Task: {{ title }}</p>
  <van-dialog v-model:show="open" close-on-click-overlay confirm-button-text="Done" title="Edit task">
    <van-field v-model="title" label="Title" />
  </van-dialog>
</template>
