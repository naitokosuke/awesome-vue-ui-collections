<script setup lang="ts">
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <van-field v-model="name" label="Name" placeholder="Your name" @keydown.enter="sent = name" />
  <p>{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
