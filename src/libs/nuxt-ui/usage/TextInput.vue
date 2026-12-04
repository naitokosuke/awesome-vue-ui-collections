<script setup lang="ts">
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <UInput v-model="name" aria-label="Name" placeholder="Your name" @keydown.enter="sent = name" />
  <p class="mt-3">{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
