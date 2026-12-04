<script setup lang="ts">
import { ref } from "vue";
import { Suggestion, Suggestions } from "../ui/suggestion";

const count = ref(0);
</script>

<template>
  <Suggestions>
    <Suggestion suggestion="Latest AI trends" @click="count++" />
    <Suggestion suggestion="How does ML work?" @click="count++" />
    <Suggestion suggestion="Explain quantum computing" @click="count++" />
  </Suggestions>
  <p class="mt-3">Clicked {{ count }} times</p>
</template>
