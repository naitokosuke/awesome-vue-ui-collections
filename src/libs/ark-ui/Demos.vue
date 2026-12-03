<script setup lang="ts">
import { createListCollection, Dialog, Field, Select, Switch } from "@ark-ui/vue";
import { ref } from "vue";
import DemoCells from "../DemoCells.vue";
import { useMountContext } from "../mount";

const { controls, overlay } = useMountContext();

const fruits = createListCollection({ items: ["Apple", "Banana", "Cherry"] });
const name = ref("");
const fruit = ref<string[]>([]);
const enabled = ref(true);
const open = ref(false);
</script>

<template>
  <DemoCells class="ark-demo" :class="`ark-size-${controls.size}`">
    <!-- Ark UI has no Button primitive -->
    <template #button="{ disabled }">
      <button type="button" class="control button primary" :disabled>{{ controls.label }}</button>
    </template>

    <template #input="{ disabled }">
      <Field.Root class="field" :disabled>
        <Field.Label class="label">Name</Field.Label>
        <Field.Input v-model="name" class="control input" placeholder="Name" />
      </Field.Root>
    </template>

    <template #select="{ disabled }">
      <Select.Root v-model="fruit" :collection="fruits" :disabled :positioning="{ gutter: 4, sameWidth: true }">
        <Select.Control class="select-control">
          <Select.Trigger aria-label="Fruit" class="control trigger">
            <Select.ValueText placeholder="Fruit" />
            <Select.Indicator class="chevron">▾</Select.Indicator>
          </Select.Trigger>
        </Select.Control>
        <!-- Ark has no Portal: the positioner is teleported so it sits inside the scope. -->
        <Teleport :to="overlay">
          <Select.Positioner>
            <Select.Content class="ark-popup ark-listbox">
              <Select.Item v-for="item in fruits.items" :key="item" class="option" :item>
                <Select.ItemText>{{ item }}</Select.ItemText>
              </Select.Item>
            </Select.Content>
          </Select.Positioner>
        </Teleport>
        <Select.HiddenSelect />
      </Select.Root>
    </template>

    <template #switch="{ disabled }">
      <Switch.Root v-model:checked="enabled" class="field row" :disabled>
        <Switch.Control class="switch">
          <Switch.Thumb class="thumb" />
        </Switch.Control>
        <Switch.Label class="label">Notifications</Switch.Label>
        <Switch.HiddenInput />
      </Switch.Root>
    </template>

    <!--
      modal=false: a modal dialog locks the whole page (overflow:hidden on <body>,
      pointer-events:none on <body>, aria-hidden on every sibling). Focus trapping and
      closing on an outside click are kept, and the backdrop is Ark's own part.
    -->
    <template #dialog="{ disabled }">
      <Dialog.Root v-model:open="open" :modal="false" close-on-interact-outside trap-focus>
        <Dialog.Trigger class="control button" :disabled>Open dialog</Dialog.Trigger>
        <Teleport :to="overlay">
          <Dialog.Backdrop class="backdrop" />
          <Dialog.Positioner class="ark-dialog-positioner">
            <Dialog.Content class="ark-popup ark-dialog">
              <Dialog.Title class="title">Ark UI</Dialog.Title>
              <Dialog.Description class="text">
                This dialog is teleported into the Ark UI overlay host.
              </Dialog.Description>
              <div class="actions">
                <Dialog.CloseTrigger class="control button">Close</Dialog.CloseTrigger>
              </div>
            </Dialog.Content>
          </Dialog.Positioner>
        </Teleport>
      </Dialog.Root>
    </template>
  </DemoCells>
</template>

<!-- Deliberately plain styles: Ark UI is headless, these only make the parts visible. -->
<style>
/* Each cell's frame (DemoCells), colored by the shared headless look (../headless-theme.css). */
[data-lib='ark-ui'] .ark-demo {
  --ark-height: 32px;
  --ark-font: 14px;

  color: var(--hl-fg);
  font: var(--ark-font) / 1.4 system-ui, sans-serif;
}

[data-lib='ark-ui'] .ark-size-small {
  --ark-height: 24px;
  --ark-font: 12px;
}

[data-lib='ark-ui'] .ark-size-large {
  --ark-height: 40px;
  --ark-font: 16px;
}

/* Portalled parts live in the overlay host, outside the cells, so they set their own font. */
[data-lib='ark-ui'] .ark-popup {
  box-sizing: border-box;
  border: 1px solid var(--hl-border);
  border-radius: 6px;
  background: var(--hl-bg);
  color: var(--hl-fg);
  font: 14px / 1.4 system-ui, sans-serif;
  box-shadow: 0 4px 16px rgb(0 0 0 / 0.15);
}

/* Zag's positioner takes its z-index from the content's. */
[data-lib='ark-ui'] .ark-listbox {
  z-index: 1000;
  padding: 4px;
  outline: none;
}

[data-lib='ark-ui'] .ark-dialog-positioner {
  position: fixed;
  inset: 0;
  z-index: 1001;
  display: flex;
  align-items: center;
  justify-content: center;
}

[data-lib='ark-ui'] .ark-dialog {
  width: min(400px, calc(100vw - 32px));
  padding: 20px;
}
</style>

<style scoped>
.control {
  box-sizing: border-box;
  height: var(--ark-height);
  padding: 0 12px;
  border: 1px solid var(--hl-border);
  border-radius: var(--hl-radius);
  background: var(--hl-bg);
  color: var(--hl-fg);
  font: inherit;
}

.control:focus-visible,
.switch[data-focus-visible] {
  outline: 2px solid var(--hl-focus);
  outline-offset: 1px;
}

.control:disabled,
.control[data-disabled],
.switch[data-disabled] {
  opacity: 0.5;
  cursor: not-allowed;
}

.button {
  cursor: pointer;
}

.button:not(:disabled):hover {
  background: var(--hl-hover);
}

.primary {
  border-color: var(--hl-accent);
  background: var(--hl-accent);
  color: var(--hl-accent-fg);
}

.primary:not(:disabled):hover {
  background: var(--hl-accent);
  opacity: 0.85;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}

.field.row {
  flex-direction: row;
  align-items: center;
  gap: 8px;
}

.label {
  color: var(--hl-muted);
}

.row .label {
  color: inherit;
}

.input {
  width: 100%;
}

.select-control {
  width: 100%;
}

.trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  cursor: pointer;
}

.trigger[data-placeholder-shown] {
  color: var(--hl-muted);
}

.chevron {
  color: var(--hl-muted);
}

.switch {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  width: calc(var(--ark-height) * 1.5);
  height: calc(var(--ark-height) * 0.75);
  border-radius: 999px;
  background: var(--hl-off);
  cursor: pointer;
}

.switch[data-state='checked'] {
  background: var(--hl-accent);
}

.thumb {
  display: block;
  width: calc(var(--ark-height) * 0.75 - 4px);
  height: calc(var(--ark-height) * 0.75 - 4px);
  border-radius: 50%;
  background: var(--hl-bg);
  transform: translateX(2px);
  transition: transform 0.15s;
}

.thumb[data-state='checked'] {
  transform: translateX(calc(var(--ark-height) * 0.75 + 2px));
}

.option {
  padding: 6px 8px;
  border-radius: 4px;
  cursor: pointer;
}

.option[data-highlighted] {
  background: var(--hl-hover);
}

.option[data-state='checked'] {
  font-weight: 600;
}

.backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgb(0 0 0 / 0.4);
}

.title {
  margin: 0 0 8px;
  font-size: 18px;
}

.text {
  margin: 0;
  color: var(--hl-muted);
}

.actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
