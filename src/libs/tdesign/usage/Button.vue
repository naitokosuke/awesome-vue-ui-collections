<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <t-space break-line>
    <t-button theme="primary" @click="count++">Click</t-button>
    <t-button theme="default">Cancel</t-button>
    <t-button theme="default" variant="text">Skip</t-button>
    <t-button theme="danger">Delete</t-button>
    <t-button disabled>Disabled</t-button>
  </t-space>
  <p>Clicked {{ count }} times</p>
</template>
