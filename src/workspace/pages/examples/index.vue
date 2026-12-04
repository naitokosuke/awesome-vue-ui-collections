<script setup lang="ts">
import { EXAMPLES } from "../../examples";
import IndexPage from "../../IndexPage.vue";
import { examplePath } from "../../kits";

const cards = EXAMPLES.map(({ id, name, description }) => ({ to: examplePath(id), name, description }));
</script>

<template>
  <IndexPage
    lead="Small apps, each built by every library from its own components through one shared kit interface."
    title="Examples"
    :sections="[{ cards }]"
  />
</template>
