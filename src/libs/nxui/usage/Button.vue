<script setup lang="ts">
import { computed, ref } from "vue";
import { usePreferredDark } from "@vueuse/core";
import { SpecularButton } from "../ui/specular-button";

const count = ref(0);
const isDark = usePreferredDark();
const light = computed(() =>
  isDark.value ? {} : { tint: "#18181b", tintOpacity: 1, textColor: "#fafafa", baseColor: "#3f3f46" },
);
</script>

<template>
  <SpecularButton v-bind="light" @click="count++">Get Started</SpecularButton>
  <p class="mt-3">Clicked {{ count }} times</p>
</template>
