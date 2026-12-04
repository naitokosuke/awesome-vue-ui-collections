<script setup lang="ts">
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <a-checkbox v-model="done">Write the docs</a-checkbox>
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>
