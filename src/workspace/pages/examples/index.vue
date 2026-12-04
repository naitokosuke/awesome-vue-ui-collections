<script setup lang="ts">
import { EXAMPLES } from "../../examples";
import IndexPage from "../../IndexPage.vue";
import { examplePath } from "../../kits";
import { travelName } from "../../travel";

const cards = EXAMPLES.map(({ id, name }) => ({ to: examplePath(id), name, travel: travelName.example(id) }));
</script>

<template>
  <IndexPage
    title="Examples"
    :summary="`${cards.length} examples, each built by every library`"
    :sections="[{ cards }]"
  />
</template>
