<script setup lang="ts">
import { Badge } from "@astryx-vue/core/Badge";
import { Card } from "@astryx-vue/core/Card";
import { Heading } from "@astryx-vue/core/Heading";
import { HStack, VStack } from "@astryx-vue/core/Stack";
import { Text } from "@astryx-vue/core/Text";
</script>

<template>
  <HStack :gap="4" wrap="wrap">
    <Card :padding="4">
      <VStack :gap="2" align="start">
        <Heading :level="3">Write the docs</Heading>
        <Text color="secondary">Explain the API to new contributors.</Text>
        <Badge label="In review" variant="blue" />
      </VStack>
    </Card>
    <Card :padding="4">
      <VStack :gap="2" align="start">
        <Heading :level="3">Ship 1.0</Heading>
        <Text color="secondary">Cut the release and publish it.</Text>
        <Badge label="Waiting" variant="orange" />
      </VStack>
    </Card>
  </HStack>
</template>
