<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <v-btn color="primary" @click="open = true">Edit task</v-btn>
  <p class="mt-3">Task: {{ title }}</p>
  <v-dialog v-model="open" max-width="480">
    <v-card title="Edit task">
      <v-card-text>
        <v-text-field v-model="title" label="Title" />
      </v-card-text>
      <v-card-actions>
        <v-btn @click="open = false">Done</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
