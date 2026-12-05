<script setup lang="ts">
import { QBtn } from "quasar";
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <div class="row q-gutter-sm">
    <q-btn color="primary" label="Click" @click="count++" />
    <q-btn label="Cancel" />
    <q-btn flat label="Skip" />
    <q-btn color="negative" flat label="Delete" />
    <q-btn disable label="Disabled" />
  </div>
  <p class="q-mt-md">Clicked {{ count }} times</p>
</template>
