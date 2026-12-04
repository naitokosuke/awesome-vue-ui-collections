<script setup lang="ts">
import type { PickerConfirmEventParams } from "vant";
import { ref } from "vue";

const due = ref("");
const open = ref(false);

function onConfirm({ selectedValues }: PickerConfirmEventParams) {
  due.value = selectedValues.join("-");
  open.value = false;
}
</script>

<!-- Button texts are set, as Vant defaults to Chinese. -->
<template>
  <van-field :model-value="due" is-link label="Due date" readonly @click="open = true" />
  <van-popup v-model:show="open" position="bottom">
    <van-date-picker cancel-button-text="Cancel" confirm-button-text="OK" @confirm="onConfirm" @cancel="open = false" />
  </van-popup>
  <p>Due: {{ due || "none" }}</p>
</template>
