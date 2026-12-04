<script setup lang="ts">
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <t-textarea v-model="notes" aria-label="Notes" placeholder="Notes" />
  <p>{{ notes.length }} / 200</p>
</template>
