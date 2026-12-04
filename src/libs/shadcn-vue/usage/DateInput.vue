<script setup lang="ts">
import { ref } from "vue";
import { Input } from "../ui/input";

const due = ref("");
</script>

<template>
  <Input v-model="due" aria-label="Due date" type="date" />
  <p class="mt-3">Due: {{ due || "none" }}</p>
</template>
