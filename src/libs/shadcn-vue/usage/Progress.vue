<script setup lang="ts">
import { ref } from "vue";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";

const done = ref(3);
const total = 5;
</script>

<template>
  <Progress :model-value="(done / total) * 100" aria-label="Tasks done" />
  <div class="mt-3 flex flex-wrap items-center gap-3">
    <Button variant="outline" :disabled="done === 0" @click="done--">Undo</Button>
    <Button :disabled="done === total" @click="done++">Complete one</Button>
    <span>{{ done }} of {{ total }} done</span>
  </div>
</template>
