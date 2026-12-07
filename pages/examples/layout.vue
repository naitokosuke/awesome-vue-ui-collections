<script setup lang="ts">
import { useParams } from "@void/vue";
import ExamplesLayout from "../../src/features/examples/ExamplesLayout.vue";

// Its pages' params: none on the list, the example's id, then the library's.
const params = useParams<{ example?: string; lib?: string }>();
</script>

<template>
  <ExamplesLayout :example="params.example" :lib="params.lib">
    <slot />
  </ExamplesLayout>
</template>
