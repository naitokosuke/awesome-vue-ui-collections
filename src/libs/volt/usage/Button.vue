<script setup lang="ts">
import { ref } from "vue";
import Button from "../ui/Button.vue";
import DangerButton from "../ui/DangerButton.vue";
import SecondaryButton from "../ui/SecondaryButton.vue";

const count = ref(0);
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <Button label="Click" @click="count++" />
    <SecondaryButton label="Cancel" />
    <SecondaryButton label="Skip" variant="text" />
    <DangerButton label="Delete" />
    <Button disabled label="Disabled" />
  </div>
  <p class="mt-3">Clicked {{ count }} times</p>
</template>
