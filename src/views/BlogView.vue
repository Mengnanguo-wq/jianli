<template>
  <div class="page">
    <div class="page-inner">
      <ScrollReveal>
        <SectionTitle prefix="// 03" :subtitle="$t('blog.subtitle')">
          {{ $t('blog.title') }}
        </SectionTitle>
      </ScrollReveal>

      <ScrollReveal>
        <div class="coming-soon">
          <div class="cs-icon">
            <span class="cs-bracket">&lt;</span>
            <span class="cs-code">blog</span>
            <span class="cs-bracket">/&gt;</span>
          </div>
          <h2>{{ $t('blog.coming_soon') }}</h2>
          <p>{{ $t('blog.coming_soon_desc') }}</p>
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
}

.coming-soon {
  text-align: center;
  padding: 80px 0;
}

.cs-icon {
  font-family: var(--font-mono);
  font-size: 28px;
  color: var(--accent-primary);
  margin-bottom: 24px;
}

.cs-bracket {
  color: var(--text-muted);
}

.cs-code {
  color: var(--accent-secondary);
}

.coming-soon h2 {
  font-size: 24px;
  margin-bottom: 12px;
}

.coming-soon p {
  color: var(--text-secondary);
  font-size: 15px;
}
</style>
