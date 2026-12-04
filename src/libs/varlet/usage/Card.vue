<template>
  <var-space>
    <var-card description="Explain the API to new contributors." title="Write the docs">
      <template #extra>
        <var-chip type="info">In review</var-chip>
      </template>
    </var-card>
    <var-card description="Cut the release and publish it." title="Ship 1.0">
      <template #extra>
        <var-chip type="warning">Waiting</var-chip>
      </template>
    </var-card>
  </var-space>
</template>
