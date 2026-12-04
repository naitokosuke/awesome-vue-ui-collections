<script setup lang="ts">
import { OTag } from "@oruga-ui/oruga-next";
</script>

<!-- Oruga has no card: a plain box drawn with theme-oruga's control tokens. -->
<template>
  <div class="cards">
    <article class="card">
      <h3>Write the docs</h3>
      <p>Explain the API to new contributors.</p>
      <o-tag variant="info">In review</o-tag>
    </article>
    <article class="card">
      <h3>Ship 1.0</h3>
      <p>Cut the release and publish it.</p>
      <o-tag variant="warning">Waiting</o-tag>
    </article>
  </div>
</template>

<style scoped>
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.card {
  padding: 1rem;
  border: 1px solid var(--oruga-control-border-color);
  border-radius: var(--oruga-border-radius);
}
</style>
