<template>
  <div class="page">
    <div class="page-inner">
      <ScrollReveal>
        <SectionTitle prefix="// 04" :subtitle="$t('github.subtitle')">
          {{ $t('github.title') }}
        </SectionTitle>
      </ScrollReveal>

      <ScrollReveal>
        <div v-if="projects.length > 0" class="project-grid">
          <ProjectCard
            v-for="p in projects"
            :key="p.title"
            :title="p.title"
            :description="p.description"
            :tags="p.tags"
            :link="p.link"
          />
        </div>
        <div v-else class="empty-state">
          <p>{{ $t('github.no_repos') }}</p>
        </div>
      </ScrollReveal>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SectionTitle from '@/components/SectionTitle.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import ScrollReveal from '@/components/ScrollReveal.vue'

const projects = ref([
  {
    title: 'AI Education Platform',
    description: '在线教育平台 + AI多智能体助教系统后端实现',
    tags: [
      { name: 'Spring Boot', variant: 'primary' },
      { name: 'Spring AI', variant: 'primary' },
      { name: 'Elasticsearch', variant: 'accent' },
      { name: 'Redis' }
    ],
    link: 'https://github.com'
  }
])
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

.project-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.empty-state {
  text-align: center;
  padding: 80px 0;
  color: var(--text-muted);
  font-size: 15px;
}

@media (max-width: 768px) {
  .project-grid { grid-template-columns: 1fr; }
}
</style>
