<script setup lang="ts">
import { BCard } from "bootstrap-vue-next";
import type { KitCardSlots } from "../../../workspace/kit";

defineSlots<KitCardSlots>();
</script>

<template>
  <BCard body-class="p-2" class="shadow-sm"><slot /></BCard>
</template>
