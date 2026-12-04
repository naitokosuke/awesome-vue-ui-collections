<script setup lang="ts">
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <van-field v-model="notes" label="Notes" placeholder="Notes" type="textarea" />
  <p>{{ notes.length }} / 200</p>
</template>
