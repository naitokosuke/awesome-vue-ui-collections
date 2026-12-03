<script setup lang="ts">
import { QCard, QCardSection } from "quasar";
import { useMountContext } from "../../mount";
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
const { controls } = useMountContext();
</script>

<template>
  <q-card bordered flat :dark="controls.isDark">
    <q-card-section class="q-pa-sm"><slot /></q-card-section>
  </q-card>
</template>
