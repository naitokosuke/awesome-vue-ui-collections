<script setup lang="ts">
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <n-checkbox v-model:checked="done" label="Write the docs" />
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>
