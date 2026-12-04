<script setup lang="ts">
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <van-checkbox v-model="done">Write the docs</van-checkbox>
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>
