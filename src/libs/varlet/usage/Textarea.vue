<script setup lang="ts">
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <var-input v-model="notes" placeholder="Notes" textarea />
  <p>{{ notes.length }} / 200</p>
</template>
