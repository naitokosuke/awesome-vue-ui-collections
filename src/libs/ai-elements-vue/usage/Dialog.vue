<script setup lang="ts">
import { ref } from "vue";
import {
  ModelSelector,
  ModelSelectorContent,
  ModelSelectorEmpty,
  ModelSelectorGroup,
  ModelSelectorInput,
  ModelSelectorItem,
  ModelSelectorList,
  ModelSelectorTrigger,
} from "../ui/model-selector";
import { PromptInputButton } from "../ui/prompt-input";

const open = ref(false);
const model = ref("Claude Sonnet");
const models = ["Claude Sonnet", "GPT-4o", "Gemini 2.0 Flash"];
</script>

<template>
  <ModelSelector v-model:open="open">
    <ModelSelectorTrigger as-child>
      <PromptInputButton size="sm" variant="outline">{{ model }}</PromptInputButton>
    </ModelSelectorTrigger>
    <ModelSelectorContent>
      <ModelSelectorInput placeholder="Search models..." />
      <ModelSelectorList>
        <ModelSelectorEmpty>No models found.</ModelSelectorEmpty>
        <ModelSelectorGroup heading="Models">
          <ModelSelectorItem
            v-for="item in models"
            :key="item"
            :value="item"
            @select="
              model = item;
              open = false;
            "
          >
            {{ item }}
          </ModelSelectorItem>
        </ModelSelectorGroup>
      </ModelSelectorList>
    </ModelSelectorContent>
  </ModelSelector>
  <p class="mt-3">Model: {{ model }}</p>
</template>
