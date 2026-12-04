<script setup lang="ts">
import { QBadge, QCard, QCardSection } from "quasar";
</script>

<template>
  <div class="row q-col-gutter-md">
    <div class="col-12 col-sm-6">
      <q-card>
        <q-card-section>
          <div class="text-h6">Write the docs</div>
          <p>Explain the API to new contributors.</p>
          <q-badge color="info" label="In review" />
        </q-card-section>
      </q-card>
    </div>
    <div class="col-12 col-sm-6">
      <q-card>
        <q-card-section>
          <div class="text-h6">Ship 1.0</div>
          <p>Cut the release and publish it.</p>
          <q-badge color="warning" label="Waiting" />
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>
