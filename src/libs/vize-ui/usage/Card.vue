<script setup lang="ts">
import { Badge } from "@vizejs/ui/badge";
import { Card } from "@vizejs/ui/card";
</script>

<template>
  <div class="cards">
    <Card class="card">
      <h3>Write the docs</h3>
      <p>Explain the API to new contributors.</p>
      <Badge class="tag">In review</Badge>
    </Card>
    <Card class="card">
      <h3>Ship 1.0</h3>
      <p>Cut the release and publish it.</p>
      <Badge class="tag">Waiting</Badge>
    </Card>
  </div>
</template>

<style scoped>
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space);
}

.card {
  flex: 1 1 200px;
  padding: calc(var(--space) * 2);
  border: 1px solid color-mix(in oklab, CanvasText 15%, transparent);
  border-radius: var(--radius);
  background: Canvas;
}

h3 {
  margin: 0;
  font-size: 16px;
}

.tag {
  display: inline-flex;
  align-items: center;
  padding: calc(var(--space) / 2) var(--space);
  border-radius: var(--radius);
  background: color-mix(in oklab, var(--accent) 15%, Canvas);
  color: CanvasText;
  font-size: 0.875em;
}
</style>
