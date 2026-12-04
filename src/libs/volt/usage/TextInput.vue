<script setup lang="ts">
import { ref } from "vue";
import InputText from "../ui/InputText.vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <InputText v-model="name" aria-label="Name" placeholder="Your name" @keydown.enter="sent = name" />
  <p class="mt-3">{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>
