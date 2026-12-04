<script setup lang="ts">
import { CheckboxInput } from "@astryx-vue/core/CheckboxInput";
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <CheckboxInput v-model="done" label="Write the docs" />
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>
