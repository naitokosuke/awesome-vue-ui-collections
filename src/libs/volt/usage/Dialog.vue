<script setup lang="ts">
import { ref } from "vue";
import Button from "../ui/Button.vue";
import Dialog from "../ui/Dialog.vue";
import InputText from "../ui/InputText.vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <Button label="Edit task" @click="open = true" />
  <p class="mt-3">Task: {{ title }}</p>
  <Dialog v-model:visible="open" class="w-[30rem]" header="Edit task" modal>
    <InputText v-model="title" aria-label="Title" fluid />
    <template #footer>
      <Button label="Done" @click="open = false" />
    </template>
  </Dialog>
</template>
