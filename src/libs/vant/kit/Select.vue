<script setup lang="ts">
import { computed, ref } from "vue";
import { useMountContext } from "../../mount";
import type { KitSelectEmits, KitSelectProps } from "../../../workspace/kit";
import { vControlLabel } from "./controlLabel";

const { modelValue, options } = defineProps<KitSelectProps>();
const emit = defineEmits<KitSelectEmits>();
const { overlay } = useMountContext();
const open = ref(false);
const label = computed(() => options.find((option) => option.value === modelValue)?.label ?? "");

function pick(value: string) {
  emit("update:modelValue", value);
  open.value = false;
}
</script>

<!-- Vant has no select: its pattern is a read-only Field opening a Picker in a Popup.
     Button texts are set here, as Vant defaults to Chinese. -->
<template>
  <van-field v-control-label="ariaLabel" :model-value="label" is-link readonly @click="open = true" />
  <van-popup v-model:show="open" position="bottom" round :teleport="overlay" :lock-scroll="false">
    <van-picker
      :model-value="[modelValue]"
      :columns="options"
      :columns-field-names="{ text: 'label' }"
      cancel-button-text="Cancel"
      confirm-button-text="OK"
      @confirm="({ selectedValues }) => pick(String(selectedValues[0]))"
      @cancel="open = false"
    />
  </van-popup>
</template>
