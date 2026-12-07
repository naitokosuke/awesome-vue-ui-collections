<!-- `/code/frame/`: the code page's Result frame (./Preview.vue), run by ./frame.ts once its canvas is in the document. -->
<script setup lang="ts">
import { onMounted } from "vue";
import "../../shared/styles/tokens.css";
import "./frame.css";

onMounted(() => import("./frame"));
</script>

<template>
  <!-- frame.ts swaps the canvas for each new build, inside this wrapper. -->
  <div>
    <div id="canvas" class="canvas" />
  </div>
</template>
