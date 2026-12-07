<script setup lang="ts">
import { useParams } from "@void/vue";
import ExampleView from "../../../src/features/examples/ExampleView.vue";

const params = useParams<"/examples/[example]/[lib]/">();
</script>

<template>
  <ExampleView :example="params.example" :lib="params.lib" />
</template>
