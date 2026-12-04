<script setup lang="ts">
import { ref } from "vue";
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "../ui/prompt-input";
import type { PromptInputMessage } from "../ui/prompt-input";

const sent = ref("");

function submit(message: PromptInputMessage) {
  sent.value = message.text;
}
</script>

<template>
  <PromptInput @submit="submit">
    <PromptInputBody>
      <PromptInputTextarea placeholder="Ask anything" />
    </PromptInputBody>
    <PromptInputFooter>
      <PromptInputTools />
      <PromptInputSubmit />
    </PromptInputFooter>
  </PromptInput>
  <p class="mt-3">{{ sent ? `Sent: ${sent}` : "Type a message and press Enter" }}</p>
</template>
