<script setup lang="ts">
import { ref, useId } from "vue";
import Checkbox from "../ui/Checkbox.vue";

const id = useId();
const done = ref(false);
</script>

<template>
  <div class="flex items-center gap-2">
    <Checkbox v-model="done" :input-id="id" binary />
    <label :for="id">Write the docs</label>
  </div>
  <p class="mt-3">{{ done ? "Done" : "Not done yet" }}</p>
</template>
