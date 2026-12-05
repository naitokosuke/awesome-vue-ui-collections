<script setup lang="ts">
import { Button } from "@astryx-vue/core/Button";
import { HStack } from "@astryx-vue/core/Stack";
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <HStack :gap="2" wrap="wrap">
    <Button label="Click" variant="primary" @click="count++" />
    <Button label="Cancel" variant="secondary" />
    <Button label="Skip" variant="ghost" />
    <Button label="Delete" variant="destructive" />
    <Button is-disabled label="Disabled" />
  </HStack>
  <p>Clicked {{ count }} times</p>
</template>
