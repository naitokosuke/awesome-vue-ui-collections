<script setup lang="ts">
import { BFormInput } from "bootstrap-vue-next";
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <BFormInput v-model="name" aria-label="Name" placeholder="Your name" @keydown.enter="sent = name" />
  <p>{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
