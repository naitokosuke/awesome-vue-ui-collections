<script setup lang="ts">
import { OCheckbox } from "@oruga-ui/oruga-next";
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <o-checkbox v-model="done" label="Write the docs" />
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>
