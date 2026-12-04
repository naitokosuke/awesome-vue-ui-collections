<script setup lang="ts">
import { QInput } from "quasar";
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <q-input v-model="notes" aria-label="Notes" maxlength="200" placeholder="Notes" type="textarea" />
  <p class="q-mt-md">{{ notes.length }} / 200</p>
</template>
