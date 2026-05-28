<template>
  <div class="page">
    <div class="page-inner">
      <ScrollReveal>
        <SectionTitle prefix="// 05" :subtitle="$t('about.subtitle')">
          {{ $t('about.title') }}
        </SectionTitle>
      </ScrollReveal>

      <ScrollReveal>
        <div class="card education-card">
          <h3>{{ $t('about.education_title') }}</h3>
          <div class="edu-detail">
            <span class="edu-name">{{ $t('about.education_school') }}</span>
            <span class="edu-major">{{ $t('about.education_major') }}</span>
            <span class="edu-period">{{ $t('about.education_period') }}</span>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div class="card">
          <h3>{{ $t('about.interests_title') }}</h3>
          <ul class="list">
            <li>{{ $t('about.interests_1') }}</li>
            <li>{{ $t('about.interests_2') }}</li>
            <li>{{ $t('about.interests_3') }}</li>
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div class="card">
          <h3>{{ $t('about.direction_title') }}</h3>
          <p class="direction-text">{{ $t('about.direction_desc') }}</p>
        </div>
      </ScrollReveal>
    </div>
  </div>
</template>

<script setup>
import SectionTitle from '@/components/SectionTitle.vue'
import ScrollReveal from '@/components/ScrollReveal.vue'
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
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.card {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 28px;
}

.card h3 {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--accent-primary);
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.education-card .edu-detail {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: baseline;
}

.edu-name {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
}

.edu-major {
  font-size: 14px;
  color: var(--text-secondary);
}

.edu-period {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent-primary);
  padding: 2px 10px;
  background: rgba(167, 139, 250, 0.1);
  border-radius: 12px;
  margin-left: auto;
}

.list {
  list-style: none;
  padding: 0;
}

.list li {
  position: relative;
  padding-left: 20px;
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 2;
}

.list li::before {
  content: '▹';
  position: absolute;
  left: 0;
  color: var(--accent-primary);
}

.direction-text {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.8;
}
</style>
