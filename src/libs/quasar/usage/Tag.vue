<script setup lang="ts">
import { QBadge } from "quasar";
</script>

<template>
  <div class="row q-gutter-sm">
    <q-badge color="grey-7" label="Draft" />
    <q-badge color="info" label="In review" />
    <q-badge color="positive" label="Done" />
    <q-badge color="warning" label="Waiting" />
    <q-badge color="negative" label="Blocked" />
  </div>
</template>
