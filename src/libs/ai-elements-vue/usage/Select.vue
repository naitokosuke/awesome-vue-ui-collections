<script setup lang="ts">
import { ref } from "vue";
import {
  PromptInputSelect,
  PromptInputSelectContent,
  PromptInputSelectItem,
  PromptInputSelectTrigger,
  PromptInputSelectValue,
} from "../ui/prompt-input";

const status = ref("todo");
</script>

<template>
  <PromptInputSelect v-model="status">
    <PromptInputSelectTrigger aria-label="Status">
      <PromptInputSelectValue />
    </PromptInputSelectTrigger>
    <PromptInputSelectContent>
      <PromptInputSelectItem value="todo">To do</PromptInputSelectItem>
      <PromptInputSelectItem value="doing">In progress</PromptInputSelectItem>
      <PromptInputSelectItem value="done">Done</PromptInputSelectItem>
    </PromptInputSelectContent>
  </PromptInputSelect>
  <p class="mt-3">Status: {{ status }}</p>
</template>
