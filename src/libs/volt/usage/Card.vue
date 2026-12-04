<script setup lang="ts">
import Card from "../ui/Card.vue";
import Tag from "../ui/Tag.vue";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Card>
      <template #title>Write the docs</template>
      <template #content>
        <p class="mb-3">Explain the API to new contributors.</p>
        <Tag severity="info" value="In review" />
      </template>
    </Card>
    <Card>
      <template #title>Ship 1.0</template>
      <template #content>
        <p class="mb-3">Cut the release and publish it.</p>
        <Tag severity="warn" value="Waiting" />
      </template>
    </Card>
  </div>
</template>
