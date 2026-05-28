<template>
  <div class="project-card">
    <div class="card-header">
      <h3>{{ title }}</h3>
      <span v-if="period" class="period">{{ period }}</span>
    </div>
    <p v-if="description" class="description">{{ description }}</p>
    <div v-if="tags.length" class="tags">
      <SkillTag v-for="tag in tags" :key="tag.name" :variant="tag.variant">
        {{ tag.name }}
      </SkillTag>
    </div>
    <a v-if="link" :href="link" target="_blank" class="card-link">
      {{ $t('github.visit') }} &rarr;
    </a>
  </div>
</template>

<script setup>
import SkillTag from './SkillTag.vue'

defineProps({
  title: { type: String, required: true },
  period: { type: String, default: '' },
  description: { type: String, default: '' },
  tags: { type: Array, default: () => [] },
  link: { type: String, default: '' }
})
</script>

<style>
.project-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 28px;
  transition: all var(--transition);
}

.project-card:hover {
  border-color: var(--accent-primary);
  box-shadow: 0 0 20px rgba(167, 139, 250, 0.08);
  transform: translateY(-2px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
}

.card-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.period {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent-primary);
  padding: 2px 10px;
  background: rgba(167, 139, 250, 0.1);
  border-radius: 12px;
  white-space: nowrap;
}

.description {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 16px;
  line-height: 1.7;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.card-link {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--accent-primary);
  transition: color var(--transition);
}

.card-link:hover {
  color: var(--accent-secondary);
}
</style>
