<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <div class="d-flex flex-wrap ga-3">
    <v-btn color="primary" @click="count++">Click</v-btn>
    <v-btn variant="tonal">Cancel</v-btn>
    <v-btn variant="text">Skip</v-btn>
    <v-btn color="error" variant="text">Delete</v-btn>
    <v-btn disabled>Disabled</v-btn>
  </div>
  <p class="mt-3">Clicked {{ count }} times</p>
</template>
