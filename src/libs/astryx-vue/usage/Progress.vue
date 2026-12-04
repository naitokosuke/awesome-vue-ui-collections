<script setup lang="ts">
import { Button } from "@astryx-vue/core/Button";
import { ProgressBar } from "@astryx-vue/core/ProgressBar";
import { HStack } from "@astryx-vue/core/Stack";
import { ref } from "vue";

const done = ref(3);
const total = 5;
</script>

<template>
  <ProgressBar :value="(done / total) * 100" label="Tasks done" />
  <HStack :gap="2" align="center" style="margin-top: 12px" wrap="wrap">
    <Button label="Undo" :is-disabled="done === 0" @click="done--" />
    <Button label="Complete one" variant="primary" :is-disabled="done === total" @click="done++" />
    <span>{{ done }} of {{ total }} done</span>
  </HStack>
</template>
