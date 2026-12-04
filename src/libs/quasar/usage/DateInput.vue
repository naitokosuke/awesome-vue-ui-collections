<script setup lang="ts">
import { QDate, QIcon, QInput, QPopupProxy } from "quasar";
import { ref } from "vue";

const due = ref<string | null>(null);
</script>

<template>
  <q-input v-model="due" aria-label="Due date" mask="####-##-##">
    <template #append>
      <q-icon class="cursor-pointer" name="event">
        <q-popup-proxy>
          <q-date v-model="due" mask="YYYY-MM-DD" />
        </q-popup-proxy>
      </q-icon>
    </template>
  </q-input>
  <p class="q-mt-md">Due: {{ due || "none" }}</p>
</template>
