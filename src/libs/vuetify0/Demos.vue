<script setup lang="ts">
import { Button, Dialog, Input, Select, Switch } from "@vuetify/v0";
import { ref, useId } from "vue";
import DemoCells from "../DemoCells.vue";
import { useMountContext } from "../mount";

const { controls, overlay } = useMountContext();
const id = useId();

const fruits = ["Apple", "Banana", "Cherry"];
const name = ref("");
const fruit = ref<string>();
const enabled = ref(true);
const open = ref(false);
</script>

<template>
  <DemoCells class="v0-demo" :class="`v0-size-${controls.size}`">
    <template #button="{ disabled }">
      <Button.Root class="v0-control v0-button v0-primary" :disabled>{{ controls.label }}</Button.Root>
    </template>

    <template #input="{ disabled }">
      <Input.Root :id="`${id}-name`" v-model="name" class="v0-field" :disabled>
        <label class="v0-label" :for="`${id}-name`">Name</label>
        <Input.Control class="v0-control v0-input" placeholder="Name" />
      </Input.Root>
    </template>

    <template #select="{ disabled }">
      <Select.Root v-model="fruit" :disabled>
        <Select.Activator class="v0-control v0-trigger" label="Fruit">
          <Select.Placeholder class="v0-placeholder">Fruit</Select.Placeholder>
          <Select.Value />
          <Select.Cue class="v0-chevron">▾</Select.Cue>
        </Select.Activator>
        <!--
          Select.Content renders in place as a native [popover] (top layer, CSS
          anchor positioning). It is teleported only so it sits inside the scope.
        -->
        <Teleport :to="overlay">
          <Select.Content class="v0-popup v0-listbox">
            <Select.Item v-for="item in fruits" :key="item" class="v0-option" :value="item">
              {{ item }}
            </Select.Item>
          </Select.Content>
        </Teleport>
      </Select.Root>
    </template>

    <template #switch="{ disabled }">
      <div class="v0-field v0-row">
        <Switch.Root :id="`${id}-switch`" v-model="enabled" class="v0-switch" :disabled>
          <Switch.Thumb class="v0-thumb" />
        </Switch.Root>
        <label class="v0-label" :for="`${id}-switch`">Notifications</label>
      </div>
    </template>

    <template #dialog="{ disabled }">
      <Dialog.Root v-model="open">
        <!-- Dialog.Activator has no disabled prop; the attribute falls through to the <button>. -->
        <Dialog.Activator class="v0-control v0-button" :disabled>Open dialog</Dialog.Activator>
        <!--
          Dialog.Content is a native <dialog> opened with showModal(): top layer,
          ::backdrop and inertness come from the browser, no body locks. It has no
          portal of its own, so it is teleported to stay inside the scope.
        -->
        <Teleport :to="overlay">
          <Dialog.Content class="v0-popup v0-dialog">
            <Dialog.Title class="v0-title">Vuetify0</Dialog.Title>
            <Dialog.Description class="v0-text">
              This dialog is teleported into the Vuetify0 overlay host.
            </Dialog.Description>
            <div class="v0-actions">
              <Dialog.Close class="v0-control v0-button">Close</Dialog.Close>
            </div>
          </Dialog.Content>
        </Teleport>
      </Dialog.Root>
    </template>
  </DemoCells>
</template>

<!-- Deliberately plain styles: @vuetify/v0 is headless, these only make the primitives visible. -->
<style>
/* Shared headless look (../headless-theme.css), including its dark variant. */
[data-lib='vuetify0'] {
  --v0-fg: var(--hl-fg);
  --v0-muted: var(--hl-muted);
  --v0-bg: var(--hl-bg);
  --v0-hover: var(--hl-hover);
  --v0-border: var(--hl-border);
  --v0-focus: var(--hl-focus);
  --v0-off: var(--hl-off);
  --v0-accent: var(--hl-accent);
  --v0-accent-fg: var(--hl-accent-fg);
}

/*
 * Popup roots live in the overlay host, outside the cells, so they set their own
 * font. Both are top-layer elements (popover / modal dialog), so no z-index.
 */
[data-lib='vuetify0'] .v0-popup {
  box-sizing: border-box;
  border: 1px solid var(--v0-border);
  border-radius: 6px;
  background: var(--v0-bg);
  color: var(--v0-fg);
  font: 14px / 1.4 system-ui, sans-serif;
  box-shadow: 0 4px 16px rgb(0 0 0 / 0.15);
}

/* position / position-area / margin come inline from v0's popover adapter */
[data-lib='vuetify0'] .v0-listbox {
  min-width: anchor-size(width);
  margin-top: 4px !important;
  padding: 4px;
}

[data-lib='vuetify0'] .v0-dialog {
  width: min(400px, calc(100vw - 32px));
  padding: 20px;
}

[data-lib='vuetify0'] .v0-dialog::backdrop {
  background: rgb(0 0 0 / 0.4);
}

/*
 * Not `scoped` either: v0 roots such as Button.Root and Switch.Root render a fragment
 * (element + comment), so they never receive the scoped data-v attribute.
 */
[data-lib='vuetify0'] {
  /* Each cell's frame (DemoCells). */
  .v0-demo {
    --v0-height: 32px;
    --v0-font: 14px;

    color: var(--v0-fg);
    font: var(--v0-font) / 1.4 system-ui, sans-serif;
  }

  .v0-size-small {
    --v0-height: 24px;
    --v0-font: 12px;
  }

  .v0-size-large {
    --v0-height: 40px;
    --v0-font: 16px;
  }

  .v0-control {
    box-sizing: border-box;
    height: var(--v0-height);
    padding: 0 12px;
    border: 1px solid var(--v0-border);
    border-radius: 4px;
    background: var(--v0-bg);
    color: var(--v0-fg);
    font: inherit;
  }

  .v0-control:focus-visible,
  .v0-switch:focus-visible {
    outline: 2px solid var(--v0-focus);
    outline-offset: 1px;
  }

  .v0-control:disabled,
  .v0-control[data-disabled],
  .v0-switch[data-disabled] {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .v0-button {
    cursor: pointer;
  }

  .v0-button:not(:disabled):hover {
    background: var(--v0-hover);
  }

  .v0-primary {
    border-color: var(--v0-accent);
    background: var(--v0-accent);
    color: var(--v0-accent-fg);
  }

  .v0-primary:not(:disabled):hover {
    background: var(--v0-accent);
    opacity: 0.85;
  }

  .v0-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 100%;
  }

  .v0-field.row {
    flex-direction: row;
    align-items: center;
    gap: 8px;
  }

  .v0-label {
    color: var(--v0-muted);
  }

  .v0-row .v0-label {
    color: inherit;
  }

  .v0-input {
    width: 100%;
  }

  .v0-trigger {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    cursor: pointer;
  }

  .v0-placeholder,
  .v0-chevron {
    color: var(--v0-muted);
  }

  .v0-switch {
    position: relative;
    flex: none;
    width: calc(var(--v0-height) * 1.5);
    height: calc(var(--v0-height) * 0.75);
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: var(--v0-off);
    cursor: pointer;
  }

  .v0-switch[data-state='checked'] {
    background: var(--v0-accent);
  }

  .v0-thumb {
    display: block;
    width: calc(var(--v0-height) * 0.75 - 4px);
    height: calc(var(--v0-height) * 0.75 - 4px);
    border-radius: 50%;
    background: var(--v0-bg);
    transform: translateX(2px);
    transition: transform 0.15s;
  }

  .v0-thumb[data-state='checked'] {
    transform: translateX(calc(var(--v0-height) * 0.75 + 2px));
  }

  .v0-option {
    padding: 6px 8px;
    border-radius: 4px;
    cursor: pointer;
  }

  .v0-option:hover,
  .v0-option[data-highlighted] {
    background: var(--v0-hover);
  }

  .v0-option[data-selected] {
    font-weight: 600;
  }

  .v0-title {
    margin: 0 0 8px;
    font-size: 18px;
  }

  .v0-text {
    margin: 0;
    color: var(--v0-muted);
  }

  .v0-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
  }
}
</style>
