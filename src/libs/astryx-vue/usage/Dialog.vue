<script setup lang="ts">
import { Button } from "@astryx-vue/core/Button";
import { Dialog, DialogHeader } from "@astryx-vue/core/Dialog";
import { HStack, VStack } from "@astryx-vue/core/Stack";
import { TextInput } from "@astryx-vue/core/TextInput";
import { ref } from "vue";

const open = ref(false);
const title = ref("Write the docs");
</script>

<template>
  <Button label="Edit task" variant="primary" @click="open = true" />
  <p>Task: {{ title }}</p>
  <Dialog :is-open="open" @open-change="open = $event">
    <DialogHeader has-close-button title="Edit task" />
    <VStack :gap="4" :padding-inline="3" :padding-block-end="3">
      <TextInput v-model="title" label="Title" />
      <HStack justify="end">
        <Button label="Done" @click="open = false" />
      </HStack>
    </VStack>
  </Dialog>
</template>
