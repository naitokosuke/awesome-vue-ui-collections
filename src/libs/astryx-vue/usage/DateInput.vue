<script setup lang="ts">
import { DateInput } from "@astryx-vue/core/DateInput";
import { ref } from "vue";

const due = ref<Date | null>(null);
</script>

<template>
  <DateInput v-model="due" label="Due date" />
  <p>Due: {{ due?.toDateString() || "none" }}</p>
</template>
