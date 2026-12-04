<script setup lang="ts">
import { BFormTextarea } from "bootstrap-vue-next";
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <BFormTextarea v-model="notes" aria-label="Notes" maxlength="200" placeholder="Notes" />
  <p>{{ notes.length }} / 200</p>
</template>
