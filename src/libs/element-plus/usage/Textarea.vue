<script setup lang="ts">
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <el-input v-model="notes" aria-label="Notes" placeholder="Notes" type="textarea" :maxlength="200" />
  <p>{{ notes.length }} / 200</p>
</template>
