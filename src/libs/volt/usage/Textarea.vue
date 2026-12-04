<script setup lang="ts">
import { ref } from "vue";
import Textarea from "../ui/Textarea.vue";

const notes = ref("");
</script>

<template>
  <Textarea v-model="notes" aria-label="Notes" maxlength="200" placeholder="Notes" />
  <p class="mt-3">{{ notes.length }} / 200</p>
</template>
