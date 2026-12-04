<script setup lang="ts">
import type { PickerConfirmEventParams } from "vant";
import { computed, ref } from "vue";

const status = ref("todo");
const open = ref(false);
const columns = [
  { text: "To do", value: "todo" },
  { text: "In progress", value: "doing" },
  { text: "Done", value: "done" },
];
const label = computed(() => columns.find((column) => column.value === status.value)?.text);

function onConfirm({ selectedValues }: PickerConfirmEventParams) {
  status.value = String(selectedValues[0]);
  open.value = false;
}
</script>

<!-- Button texts are set, as Vant defaults to Chinese. -->
<template>
  <van-field :model-value="label" is-link label="Status" readonly @click="open = true" />
  <van-popup v-model:show="open" position="bottom">
    <van-picker
      :model-value="[status]"
      :columns
      cancel-button-text="Cancel"
      confirm-button-text="OK"
      @confirm="onConfirm"
      @cancel="open = false"
    />
  </van-popup>
  <p>Status: {{ status }}</p>
</template>
