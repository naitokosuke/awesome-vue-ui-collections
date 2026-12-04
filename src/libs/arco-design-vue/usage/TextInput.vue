<script setup lang="ts">
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <a-input v-model="name" placeholder="Your name" :input-attrs="{ 'aria-label': 'Name' }" @press-enter="sent = name" />
  <p>{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
