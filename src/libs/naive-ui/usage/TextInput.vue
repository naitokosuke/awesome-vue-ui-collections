<script setup lang="ts">
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <n-input
    v-model:value="name"
    placeholder="Your name"
    :input-props="{ 'aria-label': 'Name' }"
    @keydown.enter="sent = name"
  />
  <p>{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
