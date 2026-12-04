<script setup lang="ts">
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <v-text-field v-model="name" aria-label="Name" placeholder="Your name" @keydown.enter="sent = name" />
  <p>{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
