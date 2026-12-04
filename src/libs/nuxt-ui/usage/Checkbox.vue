<script setup lang="ts">
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <UCheckbox v-model="done" label="Write the docs" />
  <p class="mt-3">{{ done ? "Done" : "Not done yet" }}</p>
</template>
