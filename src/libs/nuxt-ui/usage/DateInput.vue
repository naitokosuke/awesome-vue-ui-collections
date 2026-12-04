<script setup lang="ts">
import type { DateValue } from "reka-ui";
import { shallowRef } from "vue";

const due = shallowRef<DateValue>();
</script>

<template>
  <UInputDate v-model="due" aria-label="Due date" />
  <p class="mt-3">Due: {{ due?.toString() || "none" }}</p>
</template>
