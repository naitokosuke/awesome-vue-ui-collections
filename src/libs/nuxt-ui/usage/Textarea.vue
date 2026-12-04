<script setup lang="ts">
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <UTextarea v-model="notes" aria-label="Notes" placeholder="Notes" />
  <p class="mt-3">{{ notes.length }} / 200</p>
</template>
