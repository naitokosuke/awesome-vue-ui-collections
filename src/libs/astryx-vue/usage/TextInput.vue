<script setup lang="ts">
import { TextInput } from "@astryx-vue/core/TextInput";
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <TextInput v-model="name" label="Name" placeholder="Your name" @enter="sent = name" />
  <p>{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
