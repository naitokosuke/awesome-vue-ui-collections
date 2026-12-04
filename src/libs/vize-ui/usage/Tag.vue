<script setup lang="ts">
import { Badge } from "@vizejs/ui/badge";
</script>

<template>
  <div class="row">
    <Badge class="tag">Draft</Badge>
    <Badge class="tag">In review</Badge>
    <Badge class="tag">Done</Badge>
    <Badge class="tag">Waiting</Badge>
    <Badge class="tag">Blocked</Badge>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space);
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
