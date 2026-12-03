<script setup lang="ts">
import { ref } from "vue";
import { useMountContext } from "../../mount";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
const { overlay } = useMountContext();
const open = ref(false);

function pick(value: string) {
  emit("update:modelValue", value);
  open.value = false;
}
</script>

<!-- Vant's date entry: a read-only Field opening a DatePicker (its values are [YYYY, MM, DD]) in a Popup.
     Button texts are set here, as Vant defaults to Chinese. -->
<template>
  <van-field v-control-label="ariaLabel" :model-value is-link placeholder="Empty" readonly @click="open = true" />
  <van-popup v-model:show="open" position="bottom" round :teleport="overlay" :lock-scroll="false">
    <van-date-picker
      :model-value="modelValue ? modelValue.split('-') : undefined"
      cancel-button-text="Clear"
      confirm-button-text="OK"
      @confirm="({ selectedValues }) => pick(selectedValues.join('-'))"
      @cancel="pick('')"
    />
  </van-popup>
</template>
