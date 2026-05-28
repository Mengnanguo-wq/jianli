<template>
  <div class="page">
    <div class="page-inner">
      <ScrollReveal>
        <SectionTitle prefix="// 02" :subtitle="$t('projects.subtitle')">
          {{ $t('projects.title') }}
        </SectionTitle>
      </ScrollReveal>

      <ScrollReveal>
        <div class="project-detail">
          <div class="project-hero">
            <h2>{{ $t('projects.project_1_title') }}</h2>
            <span class="badge">{{ $t('projects.project_1_period') }}</span>
          </div>

          <p class="overview">{{ $t('projects.project_1_overview') }}</p>

          <div class="arch-section">
            <h3>{{ $t('projects.section_arch') }}</h3>
            <div class="arch-tags">
              <SkillTag v-for="t in archTags" :key="t.name" :variant="t.variant">
                {{ t.name }}
              </SkillTag>
            </div>
            <p>{{ $t('projects.section_arch_desc') }}</p>
          </div>

          <div class="grid-2">
            <div class="card">
              <h3>{{ $t('projects.section_agent') }}</h3>
              <p>{{ $t('projects.section_agent_desc') }}</p>
            </div>
            <div class="card">
              <h3>{{ $t('projects.section_rag') }}</h3>
              <p>{{ $t('projects.section_rag_desc') }}</p>
            </div>
            <div class="card">
              <h3>{{ $t('projects.section_perf') }}</h3>
              <p>{{ $t('projects.section_perf_desc') }}</p>
            </div>
            <div class="card">
              <h3>{{ $t('projects.section_cache') }}</h3>
              <p>{{ $t('projects.section_cache_desc') }}</p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </div>
</template>

<script setup>
import SectionTitle from '@/components/SectionTitle.vue'
import SkillTag from '@/components/SkillTag.vue'
import ScrollReveal from '@/components/ScrollReveal.vue'

const archTags = [
  { name: 'SpringBoot' },
  { name: 'Spring Cloud', variant: 'primary' },
  { name: 'Spring AI', variant: 'primary' },
  { name: 'Spring AI Alibaba', variant: 'primary' },
  { name: 'Mybatis/MybatisPlus' },
  { name: 'Elasticsearch', variant: 'accent' },
  { name: 'Redis', variant: 'accent' }
]
</script>

<style>
.page {
  padding: 0 24px;
  padding-top: calc(64px + 60px);
  min-height: 100vh;
}

.page-inner {
  max-width: 900px;
  margin: 0 auto;
}

.project-hero {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 12px;
}

.project-hero h2 {
  font-size: 24px;
  font-weight: 600;
}

.badge {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent-primary);
  padding: 4px 14px;
  background: rgba(167, 139, 250, 0.1);
  border: 1px solid rgba(167, 139, 250, 0.2);
  border-radius: 20px;
}

.overview {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 40px;
}

.arch-section {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 28px;
  margin-bottom: 28px;
}

.arch-section h3 {
  font-size: 14px;
  font-family: var(--font-mono);
  color: var(--accent-primary);
  margin-bottom: 16px;
  letter-spacing: 1px;
}

.arch-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.arch-section p {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
  word-break: break-all;
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.card {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 24px;
  transition: border-color var(--transition);
}

.card:hover {
  border-color: var(--accent-primary);
}

.card h3 {
  font-size: 15px;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.card p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.7;
}

@media (max-width: 768px) {
  .grid-2 { grid-template-columns: 1fr; }
}
</style>
