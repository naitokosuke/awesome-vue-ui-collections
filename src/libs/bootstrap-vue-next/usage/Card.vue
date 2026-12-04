<script setup lang="ts">
import { BBadge, BCard, BCardText } from "bootstrap-vue-next";
</script>

<template>
  <div class="d-flex flex-wrap gap-3">
    <BCard title="Write the docs">
      <BCardText>Explain the API to new contributors.</BCardText>
      <BBadge variant="primary">In review</BBadge>
    </BCard>
    <BCard title="Ship 1.0">
      <BCardText>Cut the release and publish it.</BCardText>
      <BBadge variant="warning">Waiting</BBadge>
    </BCard>
  </div>
</template>
