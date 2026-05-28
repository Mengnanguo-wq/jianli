<template>
  <div class="section-title">
    <span class="section-number">{{ prefix }}</span>
    <h2><slot /></h2>
    <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
  </div>
</template>

<script setup>
defineProps({
  prefix: { type: String, default: '' },
  subtitle: { type: String, default: '' }
})
</script>

<style>
.section-title {
  margin-bottom: 48px;
}

.section-number {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--accent-primary);
  letter-spacing: 2px;
  text-transform: uppercase;
}

h2 {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  margin-top: 8px;
}

.subtitle {
  font-size: 15px;
  color: var(--text-secondary);
  margin-top: 8px;
}
</style>
