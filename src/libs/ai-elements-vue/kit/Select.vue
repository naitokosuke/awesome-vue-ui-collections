<script setup lang="ts">
import {
  PromptInputSelect,
  PromptInputSelectContent,
  PromptInputSelectItem,
  PromptInputSelectTrigger,
  PromptInputSelectValue,
} from "../ui/prompt-input";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
</script>

<!-- PromptInput's model picker, a shadcn-vue Select. -->
<template>
  <PromptInputSelect :model-value @update:model-value="emit('update:modelValue', String($event))">
    <PromptInputSelectTrigger class="h-8 w-full" :aria-label="ariaLabel">
      <PromptInputSelectValue />
    </PromptInputSelectTrigger>
    <!-- body-lock / outside-pointer-events would set overflow and pointer-events on <body> -->
    <PromptInputSelectContent :body-lock="false" :disable-outside-pointer-events="false">
      <PromptInputSelectItem v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </PromptInputSelectItem>
    </PromptInputSelectContent>
  </PromptInputSelect>
</template>
