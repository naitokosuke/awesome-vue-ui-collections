<script setup lang="ts">
import { useTemplateRef } from "vue";
import { useMountContext } from "../../mount";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";
import { useControlLabel } from "./useControlLabel";

const props = defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { overlay } = useMountContext();
useControlLabel(useTemplateRef("root"), "input", () => props.ariaLabel);
</script>

<!-- ASelect renders a fragment, so a wrapper holds the element to search. -->
<template>
  <div ref="root">
    <a-select
      :model-value
      :options
      :popup-container="overlay"
      @update:model-value="emit('update:modelValue', String($event))"
    />
  </div>
</template>
