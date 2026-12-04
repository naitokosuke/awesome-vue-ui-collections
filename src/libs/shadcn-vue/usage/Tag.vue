<script setup lang="ts">
import { Badge } from "../ui/badge";
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Badge variant="secondary">Draft</Badge>
    <Badge class="bg-blue-500/15 text-blue-700 dark:text-blue-300" variant="secondary">In review</Badge>
    <Badge class="bg-green-500/15 text-green-700 dark:text-green-300" variant="secondary">Done</Badge>
    <Badge class="bg-orange-500/15 text-orange-700 dark:text-orange-300" variant="secondary">Waiting</Badge>
    <Badge variant="destructive">Blocked</Badge>
  </div>
</template>
