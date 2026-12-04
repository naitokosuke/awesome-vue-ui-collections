<script setup lang="ts">
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <n-input
    v-model:value="notes"
    placeholder="Notes"
    type="textarea"
    :input-props="{ 'aria-label': 'Notes' }"
    :maxlength="200"
  />
  <p>{{ notes.length }} / 200</p>
</template>
