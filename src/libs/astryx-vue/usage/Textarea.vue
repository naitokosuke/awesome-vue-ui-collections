<script setup lang="ts">
import { TextArea } from "@astryx-vue/core/TextArea";
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <TextArea v-model="notes" label="Notes" placeholder="Notes" />
  <p>{{ notes.length }} / 200</p>
</template>
