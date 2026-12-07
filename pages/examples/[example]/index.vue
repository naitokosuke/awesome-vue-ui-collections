<script setup lang="ts">
import { useParams } from "@void/vue";
import ExampleLibraries from "../../../src/features/examples/ExampleLibraries.vue";

const params = useParams<"/examples/[example]/">();
</script>

<template>
  <ExampleLibraries :example="params.example" />
</template>
