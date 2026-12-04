<script setup lang="ts">
import { Badge } from "@astryx-vue/core/Badge";
import { HStack } from "@astryx-vue/core/Stack";
</script>

<template>
  <HStack :gap="2" wrap="wrap">
    <Badge label="Draft" variant="neutral" />
    <Badge label="In review" variant="blue" />
    <Badge label="Done" variant="green" />
    <Badge label="Waiting" variant="orange" />
    <Badge label="Blocked" variant="red" />
  </HStack>
</template>
