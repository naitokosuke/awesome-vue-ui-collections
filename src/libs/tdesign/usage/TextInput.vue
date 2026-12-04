<script setup lang="ts">
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <t-input v-model="name" aria-label="Name" placeholder="Your name" @enter="sent = name" />
  <p>{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
