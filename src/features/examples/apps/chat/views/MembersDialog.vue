<script setup lang="ts">
import { computed } from "vue";
import { type Channel, ME, MEMBERS, PRESENCE_LABELS, PRESENCE_TONES } from "../model";
import { useKit } from "../../../../../shared/useKit";

const props = defineProps<{ channel: Channel }>();
const open = defineModel<boolean>("open", { required: true });

const { Button, Dialog, Tag } = useKit();

const members = computed(() => MEMBERS.filter((member) => props.channel.memberIds.includes(member.id)));
const title = computed(() => (props.channel.kind === "dm" ? "Members" : `Members of #${props.channel.name}`));
</script>

<template>
  <Dialog :open :title @update:open="(value: boolean) => (open = value)">
    <ul class="members">
      <li v-for="member in members" :key="member.id" class="member">
        <span aria-hidden="true" class="avatar">{{ member.name.charAt(0) }}</span>
        <span class="name">{{ member.id === ME ? `${member.name} (me)` : member.name }}</span>
        <Tag :tone="PRESENCE_TONES[member.presence]">{{ PRESENCE_LABELS[member.presence] }}</Tag>
      </li>
    </ul>
    <template #footer>
      <Button aria-label="Done" variant="primary" @click="open = false">Done</Button>
    </template>
  </Dialog>
</template>

<style scoped>
.members {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-2);
  min-inline-size: min(22rem, 70vw);
  margin: 0;
  padding: 0;
  list-style: none;
}

.member {
  display: flex;
  align-items: center;
  gap: var(--avc-space-3);
}

.avatar {
  display: grid;
  place-items: center;
  inline-size: 1.75rem;
  block-size: 1.75rem;
  border-radius: var(--avc-radius-md);
  border: 1px solid var(--avc-color-border);
  font-size: var(--avc-text-sm);
  font-weight: var(--avc-weight-semibold);
}

.name {
  flex: 1;
}
</style>
