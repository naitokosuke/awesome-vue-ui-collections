<script setup lang="ts">
import { QInput } from "quasar";
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <q-input v-model="name" aria-label="Name" placeholder="Your name" @keydown.enter="sent = name" />
  <p class="q-mt-md">{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
