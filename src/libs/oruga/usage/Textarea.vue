<script setup lang="ts">
import { OInput } from "@oruga-ui/oruga-next";
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <o-input v-model="notes" aria-label="Notes" placeholder="Notes" type="textarea" />
  <p>{{ notes.length }} / 200</p>
</template>
