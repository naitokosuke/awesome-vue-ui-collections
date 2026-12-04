<script setup lang="ts">
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <v-textarea v-model="notes" aria-label="Notes" maxlength="200" placeholder="Notes" />
  <p>{{ notes.length }} / 200</p>
</template>
