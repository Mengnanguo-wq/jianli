<template>
  <div ref="element" class="scroll-reveal" :class="{ visible: isVisible }">
    <slot />
  </div>
</template>

<script setup>
import { useScrollReveal } from '@/composables/useScrollReveal.js'
const { isVisible, element } = useScrollReveal()
</script>

<style>
.scroll-reveal {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
</style>
