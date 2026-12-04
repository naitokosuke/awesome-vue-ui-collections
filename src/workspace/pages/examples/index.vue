<script setup lang="ts">
import { EXAMPLES } from "../../examples";
import IndexPage from "../../IndexPage.vue";
import { examplePath } from "../../kits";
import { travelName } from "../../travel";

const cards = EXAMPLES.map(({ id, name }) => ({ to: examplePath(id), name, travel: travelName.example(id) }));
</script>

<template>
  <IndexPage
    lead="Small apps, each built by every library from its own components through one shared kit interface."
    title="Examples"
    :sections="[{ cards }]"
  />
</template>
