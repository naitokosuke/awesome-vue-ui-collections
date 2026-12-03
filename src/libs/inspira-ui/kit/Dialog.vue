<script setup lang="ts">
import { useMountContext } from "../../mount";
import { AnimatedModal, AnimatedModalBody, AnimatedModalContent, AnimatedModalFooter } from "../ui/animated-modal";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();
</script>

<!-- As in Demos.vue: teleported into the overlay host, and lock-scroll=false leaves <body> alone. -->
<template>
  <AnimatedModal :open @update:open="emit('update:open', $event)">
    <AnimatedModalBody :teleport-to="overlay" :lock-scroll="false" class="w-[min(560px,calc(100vw-32px))]">
      <AnimatedModalContent class="gap-6 overflow-y-auto md:p-8">
        <h2 class="text-xl font-semibold">{{ title }}</h2>
        <slot />
      </AnimatedModalContent>
      <AnimatedModalFooter class="gap-2">
        <slot name="footer" />
      </AnimatedModalFooter>
    </AnimatedModalBody>
  </AnimatedModal>
</template>
