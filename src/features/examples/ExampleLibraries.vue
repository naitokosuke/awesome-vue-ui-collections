<!-- `/examples/<example>/`: the libraries building one example. -->
<script setup lang="ts">
import { KIND_LABELS } from "../../shared/board";
import { KINDS } from "../../libs/types";
import { exampleOf, examplePath } from "./apps";
import IndexPage from "./IndexPage.vue";
import { workspaceLibraries } from "../../shared/kits";
import { travelName } from "./travel";

const props = defineProps<{ example: string }>();
const example = exampleOf(props.example);

const sections = KINDS.map((kind) => ({
  title: KIND_LABELS[kind].name,
  cards: workspaceLibraries
    .filter((lib) => lib.kind === kind)
    .map((lib) => ({ to: examplePath(example.id, lib), name: lib.name, travel: travelName.libName(lib.id), lib })),
}));
</script>

<template>
  <IndexPage
    :title="example.name"
    :summary="`${workspaceLibraries.length} libraries build ${example.name}`"
    :sections
  />
</template>
