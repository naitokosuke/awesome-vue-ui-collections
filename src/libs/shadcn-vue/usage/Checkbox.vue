<script setup lang="ts">
import { ref } from "vue";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";

const done = ref(false);
</script>

<template>
  <Label>
    <Checkbox v-model="done" />
    Write the docs
  </Label>
  <p class="mt-3">{{ done ? "Done" : "Not done yet" }}</p>
</template>
