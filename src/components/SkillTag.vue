<template>
  <span class="skill-tag" :class="variant">
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'default' }
})
</script>

<style>
.skill-tag {
  display: inline-block;
  padding: 4px 14px;
  border: 1px solid var(--border-color);
  border-radius: 20px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-secondary);
  transition: all var(--transition);
  cursor: default;
}

.skill-tag:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  box-shadow: 0 0 12px var(--accent-glow);
  transform: translateY(-1px);
}

.skill-tag.primary {
  background: rgba(167, 139, 250, 0.1);
  border-color: rgba(167, 139, 250, 0.3);
  color: var(--accent-primary);
}

.skill-tag.accent {
  background: rgba(244, 114, 182, 0.1);
  border-color: rgba(244, 114, 182, 0.3);
  color: var(--accent-secondary);
}
</style>
