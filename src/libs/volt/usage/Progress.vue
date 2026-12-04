<script setup lang="ts">
import { ref } from "vue";
import Button from "../ui/Button.vue";
import ProgressBar from "../ui/ProgressBar.vue";
import SecondaryButton from "../ui/SecondaryButton.vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <ProgressBar :value="(done / total) * 100" aria-label="Tasks done" />
  <div class="mt-3 flex flex-wrap items-center gap-3">
    <SecondaryButton label="Undo" :disabled="done === 0" @click="done--" />
    <Button label="Complete one" :disabled="done === total" @click="done++" />
    <span>{{ done }} of {{ total }} done</span>
  </div>
</template>
