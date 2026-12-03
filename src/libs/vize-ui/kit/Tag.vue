<script setup lang="ts">
import { Badge } from "@vizejs/ui/badge";
import type { KitTagProps, KitTagSlots } from "../../../workspace/kit";

defineProps<KitTagProps>();
defineSlots<KitTagSlots>();
</script>

<!-- Badge emits no CSS; the data-tone attribute overrides its own (accent / neutral / …) for the shared tones. -->
<template>
  <Badge class="hk-tag" :data-tone="tone"><slot /></Badge>
</template>
