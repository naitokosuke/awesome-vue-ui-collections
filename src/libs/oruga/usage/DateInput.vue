<script setup lang="ts">
import { ODatepicker } from "@oruga-ui/oruga-next";
import { ref } from "vue";

const due = ref<Date>();
</script>

<template>
  <o-datepicker v-model="due" aria-label="Due date" icon="calendar" placeholder="Click to select..." />
  <p>Due: {{ due ? due.toDateString() : "none" }}</p>
</template>
