<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <var-space>
    <var-button type="primary" @click="count++">Click</var-button>
    <var-button>Cancel</var-button>
    <var-button text>Skip</var-button>
    <var-button text type="danger">Delete</var-button>
    <var-button disabled>Disabled</var-button>
  </var-space>
  <p>Clicked {{ count }} times</p>
</template>
