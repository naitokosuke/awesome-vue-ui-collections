<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { KIND_LABELS } from "../../../../board";
import { KINDS } from "../../../../libs/types";
import type { Example } from "../../../examples";
import IndexPage from "../../../IndexPage.vue";
import { examplePath, workspaceLibraries } from "../../../kits";

const route = useRoute();
const example = computed(() => (route.params as { example: Example }).example);

const sections = computed(() =>
  KINDS.map((kind) => ({
    title: KIND_LABELS[kind].name,
    cards: workspaceLibraries
      .filter((lib) => lib.kind === kind)
      .map((lib) => ({ to: examplePath(example.value.id, lib), name: lib.name, lib })),
  })),
);
</script>

<template>
  <IndexPage
    :title="example.name"
    :lead="`${example.description} Pick a library to see it built from that library's components.`"
    :back="{ to: examplePath(), label: 'Examples' }"
    :sections
  />
</template>
