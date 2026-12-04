<script setup lang="ts">
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <a-textarea v-model="notes" placeholder="Notes" :max-length="200" :textarea-attrs="{ 'aria-label': 'Notes' }" />
  <p>{{ notes.length }} / 200</p>
</template>
