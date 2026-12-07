<!-- Every page but the code page's frame: the site's tokens, chrome and page styles (its view transitions among them). -->
<script setup lang="ts">
import "../src/shared/styles/tokens.css";
import "../src/shared/styles/chrome.css";
import "../src/shared/styles/page.css";
</script>

<template>
  <slot />
</template>
