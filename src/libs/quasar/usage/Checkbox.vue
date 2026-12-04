<script setup lang="ts">
import { QCheckbox } from "quasar";
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <q-checkbox v-model="done" label="Write the docs" />
  <p class="q-mt-md">{{ done ? "Done" : "Not done yet" }}</p>
</template>
