<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <van-space wrap>
    <van-button type="primary" @click="count++">Click</van-button>
    <van-button>Cancel</van-button>
    <van-button plain type="primary">Skip</van-button>
    <van-button type="danger">Delete</van-button>
    <van-button disabled>Disabled</van-button>
  </van-space>
  <p>Clicked {{ count }} times</p>
</template>
