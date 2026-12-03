<script setup lang="ts">
// Imported here, not registered with app.use(): Arco Design Vue declares the same `a-*` global component types.
import {
  Button as AButton,
  ConfigProvider as AConfigProvider,
  type ConfigProviderProps,
  Input as AInput,
  Modal as AModal,
  Select as ASelect,
  Space as ASpace,
  Switch as ASwitch,
  theme,
  TypographyText as ATypographyText,
} from "ant-design-vue";
import { computed, ref } from "vue";
import DemoCells from "../DemoCells.vue";
import { useMountContext } from "../mount";

const { controls, overlay } = useMountContext();

const SIZES = { small: "small", medium: "middle", large: "large" } as const;
const size = computed(() => SIZES[controls.size]);

const themeConfig = computed<ConfigProviderProps["theme"]>(() => ({
  algorithm: controls.isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
  token: controls.color ? { colorPrimary: controls.color } : {},
}));

const fruits = ["Apple", "Banana", "Cherry"].map((label) => ({ label, value: label }));
const name = ref("");
const fruit = ref<string>();
const enabled = ref(true);
const open = ref(false);
</script>

<template>
  <!-- Popups (the select's dropdown) and the modal render into the overlay host instead of <body>. -->
  <a-config-provider :theme="themeConfig" :component-size="size" :get-popup-container="() => overlay">
    <DemoCells>
      <template #button="{ disabled }">
        <a-button type="primary" :disabled>{{ controls.label }}</a-button>
      </template>

      <template #input="{ disabled }">
        <a-input v-model:value="name" placeholder="Name" :disabled />
      </template>

      <template #select="{ disabled }">
        <a-select v-model:value="fruit" placeholder="Fruit" :options="fruits" :disabled style="width: 160px" />
      </template>

      <template #switch="{ disabled }">
        <a-space align="center">
          <!-- Switch has only small and default sizes. -->
          <a-switch v-model:checked="enabled" :size="controls.size === 'small' ? 'small' : 'default'" :disabled />
          <a-typography-text>Notifications</a-typography-text>
        </a-space>
      </template>

      <template #dialog="{ disabled }">
        <a-button :disabled @click="open = true">Open dialog</a-button>
        <a-modal v-model:open="open" title="Ant Design Vue" :width="400" :get-container="() => overlay">
          This dialog is teleported into the Ant Design Vue overlay host.
          <template #footer>
            <a-button @click="open = false">Close</a-button>
          </template>
        </a-modal>
      </template>
    </DemoCells>
  </a-config-provider>
</template>
