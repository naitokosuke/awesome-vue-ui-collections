<script setup lang="ts">
import { createListCollection, Select } from "@ark-ui/vue";
import { computed } from "vue";
import { useMountContext } from "../../mount";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";

const props = defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { overlay } = useMountContext();

const collection = computed(() => createListCollection({ items: props.options }));

function update(value: string[]) {
  if (value[0] !== undefined) emit("update:modelValue", value[0]);
}
</script>

<template>
  <Select.Root
    :model-value="[modelValue]"
    :collection
    :positioning="{ gutter: 4, sameWidth: true }"
    @update:model-value="update"
  >
    <Select.Control>
      <Select.Trigger :aria-label="ariaLabel" class="hk-control hk-trigger">
        <Select.ValueText />
        <Select.Indicator class="hk-chevron">▾</Select.Indicator>
      </Select.Trigger>
    </Select.Control>
    <!-- Ark has no Portal: the positioner is teleported so it sits inside the scope. -->
    <Teleport :to="overlay">
      <Select.Positioner>
        <Select.Content class="hk-popup hk-listbox">
          <Select.Item v-for="item in collection.items" :key="item.value" class="hk-option" :item>
            <Select.ItemText>{{ item.label }}</Select.ItemText>
          </Select.Item>
        </Select.Content>
      </Select.Positioner>
    </Teleport>
  </Select.Root>
</template>
