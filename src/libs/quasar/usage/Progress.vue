<script setup lang="ts">
import { QBtn, QLinearProgress } from "quasar";
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <q-linear-progress :value="done / total" aria-label="Tasks done" />
  <div class="row items-center q-gutter-sm q-mt-sm">
    <q-btn label="Undo" :disable="done === 0" @click="done--" />
    <q-btn color="primary" label="Complete one" :disable="done === total" @click="done++" />
    <span>{{ done }} of {{ total }} done</span>
  </div>
</template>
