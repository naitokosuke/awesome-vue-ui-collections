<script setup lang="ts">
import { OInput } from "@oruga-ui/oruga-next";
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <o-input v-model="name" aria-label="Name" placeholder="Your name" @keydown.enter="sent = name" />
  <p>{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
