<script setup lang="ts">
import { BFormInput } from "bootstrap-vue-next";
import { ref } from "vue";

const due = ref("");
</script>

<template>
  <BFormInput v-model="due" aria-label="Due date" type="date" />
  <p>Due: {{ due || "none" }}</p>
</template>
