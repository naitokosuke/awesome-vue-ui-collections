<script setup lang="ts">
import { ref } from "vue";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";

const count = ref(0);
</script>

<template>
  <InteractiveHoverButton text="Click" @click="count++" />
  <p class="mt-3">Clicked {{ count }} times</p>
</template>
