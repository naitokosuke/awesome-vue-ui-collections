<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { InputGroupButtonProps } from '../input-group'
import { InputGroupButton } from '../input-group'
import { cn } from 'cn'
import { Comment, computed, Text, toRef, useSlots } from 'vue'

// Vize can't resolve upstream's `extends /* @vue-ignore */ <the wrapped component's props>`, which
// declares no runtime props: the wrapped component's props fall through as attrs either way.
// InputGroupButtonProps is the input-group's own props interface (upstream: `InstanceType<typeof InputGroupButton>['$props']`).
interface Props {
  class?: HTMLAttributes['class']
  variant?: InputGroupButtonProps['variant']
  size?: InputGroupButtonProps['size']
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'ghost',
})

const slots = useSlots()

const computedSize = computed(() => {
  if (props.size)
    return props.size

  const slotNodes = slots.default?.()

  if (!slotNodes)
    return 'icon-sm'

  const validChildren = slotNodes.filter((node) => {
    if (node.type === Comment)
      return false
    if (node.type === Text && !node.children?.toString().trim())
      return false
    return true
  })

  return validChildren.length > 1 ? 'sm' : 'icon-sm'
})

const variant = toRef(props, 'variant')

const { size, variant: _, class: __, ...restProps } = props
</script>

<template>
  <InputGroupButton
    type="button"
    :size="computedSize"
    :class="cn($props.class)"
    :variant="variant"
    v-bind="restProps"
  >
    <slot />
  </InputGroupButton>
</template>
