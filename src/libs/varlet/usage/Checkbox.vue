<script setup lang="ts">
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <var-checkbox v-model="done">Write the docs</var-checkbox>
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>
