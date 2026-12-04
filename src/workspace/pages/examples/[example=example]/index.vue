<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { KIND_LABELS } from "../../../../board";
import { KINDS } from "../../../../libs/types";
import type { Example } from "../../../examples";
import IndexPage from "../../../IndexPage.vue";
import { examplePath, workspaceLibraries } from "../../../kits";
import { travelName } from "../../../travel";

const route = useRoute();
const example = computed(() => (route.params as { example: Example }).example);

const sections = computed(() =>
  KINDS.map((kind) => ({
    title: KIND_LABELS[kind].name,
    cards: workspaceLibraries
      .filter((lib) => lib.kind === kind)
      .map((lib) => ({
        to: examplePath(example.value.id, lib),
        name: lib.name,
        travel: travelName.libName(lib.id),
        lib,
      })),
  })),
);
</script>

<template>
  <IndexPage
    :title="example.name"
    :summary="`${workspaceLibraries.length} libraries build ${example.name}`"
    :sections
  />
</template>
