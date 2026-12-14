<script setup lang="ts">
import { computed, ref, useId } from "vue";
import DemoCells from "../DemoCells.vue";
import { useMountContext } from "../mount";
import Button from "./ui/Button.vue";
import Dialog from "./ui/Dialog.vue";
import InputText from "./ui/InputText.vue";
import SecondaryButton from "./ui/SecondaryButton.vue";
import Select from "./ui/Select.vue";
import ToggleSwitch from "./ui/ToggleSwitch.vue";

const { controls, overlay } = useMountContext();
const id = useId();

// PrimeVue's `size` has no medium: it's the default.
const size = computed(() => (({ small: "small", medium: undefined, large: "large" }) as const)[controls.size]);
// ToggleSwitch has one size: scaled (layout included) around it, like the other columns' switches.
const switchZoom = computed(() => ({ small: 0.875, medium: 1, large: 1.25 })[controls.size]);

const fruits = ["Apple", "Banana", "Cherry"];
const name = ref("");
const fruit = ref<string>();
const enabled = ref(true);
const open = ref(false);
</script>

<template>
  <DemoCells style="color: var(--p-text-color)">
    <template #button="{ disabled }">
      <Button :label="controls.label" :size :disabled />
    </template>

    <template #input="{ disabled }">
      <InputText v-model="name" name="name" placeholder="Name" :size :disabled />
    </template>

    <template #select="{ disabled }">
      <!-- appendTo: the overlay renders into this library's overlay host instead of <body>. -->
      <Select
        v-model="fruit"
        :options="fruits"
        aria-label="Fruit"
        class="w-48"
        placeholder="Fruit"
        :size
        :disabled
        :append-to="overlay"
      />
    </template>

    <template #switch="{ disabled }">
      <div class="flex items-center gap-2">
        <ToggleSwitch v-model="enabled" :input-id="`${id}-switch`" :disabled :style="{ zoom: switchZoom }" />
        <label :for="`${id}-switch`">Notifications</label>
      </div>
    </template>

    <!--
      modal=false: a modal PrimeVue dialog adds a class and scrollbar padding to <body> to block
      its scroll. The backdrop is plain markup instead, under the dialog's z-index (1100).
    -->
    <template #dialog="{ disabled }">
      <Teleport :to="overlay">
        <div v-if="open" class="fixed inset-0 z-1000 bg-black/50" />
      </Teleport>
      <SecondaryButton label="Open dialog" :size :disabled @click="open = true" />
      <Dialog v-model:visible="open" header="Volt" :modal="false" :append-to="overlay" class="w-[25rem]">
        <p class="mb-5">This dialog is teleported into the Volt overlay host.</p>
        <div class="flex justify-end">
          <SecondaryButton label="Close" @click="open = false" />
        </div>
      </Dialog>
    </template>
  </DemoCells>
</template>
