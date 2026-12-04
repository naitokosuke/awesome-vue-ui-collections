<script setup lang="ts">
import Tag from "../ui/Tag.vue";
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Tag severity="secondary" value="Draft" />
    <Tag severity="info" value="In review" />
    <Tag severity="success" value="Done" />
    <Tag severity="warn" value="Waiting" />
    <Tag severity="danger" value="Blocked" />
  </div>
</template>
