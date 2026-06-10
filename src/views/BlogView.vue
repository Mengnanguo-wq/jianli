<template>
  <div class="page">
    <div class="page-inner">
      <ScrollReveal>
        <SectionTitle prefix="// 03" :subtitle="$t('blog.subtitle')">
          {{ $t('blog.title') }}
        </SectionTitle>
      </ScrollReveal>

      <ScrollReveal>
        <div class="blog-hero">
          <div class="blog-icon">
            <span class="blog-bracket">&lt;</span>
            <span class="blog-code">blog</span>
            <span class="blog-bracket">/&gt;</span>
          </div>
          <h2 class="blog-heading">{{ $t('blog.visit_title') }}</h2>
          <p class="blog-desc">{{ $t('blog.visit_desc') }}</p>

          <div class="blog-card">
            <div class="blog-url-display">
              <span class="url-label">{{ $t('blog.url_label') }}</span>
              <span class="url-value">guofolin-blog.pages.dev</span>
            </div>
            <a :href="blogUrl" target="_blank" rel="noopener noreferrer" class="blog-btn">
              {{ $t('blog.visit_btn') }}
              <span class="btn-arrow">→</span>
            </a>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </div>
</template>

<script setup>
import SectionTitle from '@/components/SectionTitle.vue'
import ScrollReveal from '@/components/ScrollReveal.vue'

const blogUrl = 'https://guofolin-blog.pages.dev'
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

.blog-hero {
  text-align: center;
  padding: 60px 0 100px;
}

.blog-icon {
  font-family: var(--font-mono);
  font-size: 32px;
  margin-bottom: 28px;
}

.blog-bracket {
  color: var(--text-muted);
}

.blog-code {
  color: var(--accent-secondary);
}

.blog-heading {
  font-size: 26px;
  margin-bottom: 14px;
  color: var(--text-primary);
}

.blog-desc {
  color: var(--text-secondary);
  font-size: 15px;
  max-width: 520px;
  margin: 0 auto 40px;
  line-height: 1.7;
}

.blog-card {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  background: rgba(167, 139, 250, 0.05);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 32px 48px;
  transition: border-color var(--transition), box-shadow var(--transition);
}

.blog-card:hover {
  border-color: var(--accent-primary);
  box-shadow: 0 0 24px rgba(167, 139, 250, 0.1);
}

.blog-url-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.url-label {
  font-size: 12px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-family: var(--font-mono);
}

.url-value {
  font-family: var(--font-mono);
  font-size: 16px;
  color: var(--accent-primary);
}

.blog-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 32px;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  color: #fff;
  border-radius: var(--radius-md);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: opacity var(--transition), transform var(--transition);
}

.blog-btn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.btn-arrow {
  font-size: 18px;
  transition: transform var(--transition);
}

.blog-btn:hover .btn-arrow {
  transform: translateX(4px);
}
</style>
