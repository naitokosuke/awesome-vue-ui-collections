<script setup lang="ts">
import { ref } from "vue";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

const status = ref("todo");
</script>

<template>
  <Select v-model="status">
    <SelectTrigger aria-label="Status">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="todo">To do</SelectItem>
      <SelectItem value="doing">In progress</SelectItem>
      <SelectItem value="done">Done</SelectItem>
    </SelectContent>
  </Select>
  <p class="mt-3">Status: {{ status }}</p>
</template>
