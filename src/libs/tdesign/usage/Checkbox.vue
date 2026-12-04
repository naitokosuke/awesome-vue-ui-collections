<script setup lang="ts">
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <t-checkbox v-model="done">Write the docs</t-checkbox>
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>
