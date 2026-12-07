<!-- `/examples/`: every example. -->
<script setup lang="ts">
import { EXAMPLES, examplePath } from "./apps";
import IndexPage from "./IndexPage.vue";

import { travelName } from "./travel";

const cards = EXAMPLES.map(({ id, name }) => ({ to: examplePath(id), name, travel: travelName.example(id) }));
</script>

<template>
  <IndexPage
    title="Examples"
    :summary="`${cards.length} examples, each built by every library`"
    :sections="[{ cards }]"
  />
</template>
