<script setup lang="ts">
import { QBtn, QCard, QCardActions, QCardSection, QDialog, QInput } from "quasar";
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <q-btn color="primary" label="Edit task" @click="open = true" />
  <p class="q-mt-md">Task: {{ title }}</p>
  <q-dialog v-model="open">
    <q-card>
      <q-card-section class="text-h6">Edit task</q-card-section>
      <q-card-section>
        <q-input v-model="title" aria-label="Title" />
      </q-card-section>
      <q-card-actions align="right">
        <q-btn flat label="Done" @click="open = false" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>
