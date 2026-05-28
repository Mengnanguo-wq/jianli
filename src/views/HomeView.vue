<template>
  <section class="hero" ref="heroRef">
    <MouseGlow />
    <div class="hero-inner">
      <div class="hero-left">
        <p class="hero-greeting">{{ $t('home.greeting') }}</p>
        <h1 class="hero-name">{{ $t('home.name') }}</h1>
        <p class="hero-title">{{ $t('home.title') }}</p>
        <p class="hero-subtitle">
          <span class="typing-text">{{ typedText }}</span>
          <span class="typing-cursor" :class="{ blink: !isDeleting }">|</span>
        </p>
        <div class="hero-actions">
          <router-link to="/contact" class="btn btn-primary">
            {{ $t('home.cta_contact') }}
          </router-link>
          <router-link to="/projects" class="btn btn-outline">
            {{ $t('home.cta_projects') }}
          </router-link>
        </div>
      </div>
      <div class="hero-right">
        <div class="particle-wrap">
          <ParticleAnimation />
        </div>
      </div>
    </div>
  </section>

  <section class="stats-section">
    <ScrollReveal>
      <div class="stats-grid">
        <div class="stat-item">
          <span class="stat-number"><span ref="stat1Ref">{{ animatedStats[0] }}</span>+</span>
          <span class="stat-label">Tech Stack</span>
        </div>
        <div class="stat-item">
          <span class="stat-number"><span ref="stat2Ref">{{ animatedStats[1] }}</span>ms</span>
          <span class="stat-label">RAG 检索延迟</span>
        </div>
        <div class="stat-item">
          <span class="stat-number"><span ref="stat3Ref">{{ animatedStats[2] }}</span>%</span>
          <span class="stat-label">DB QPS 优化</span>
        </div>
        <div class="stat-item">
          <span class="stat-number"><span ref="stat4Ref">{{ animatedStats[3] }}</span>s</span>
          <span class="stat-label">TTFB 响应</span>
        </div>
      </div>
    </ScrollReveal>
  </section>

  <section class="skills-section">
    <ScrollReveal>
      <SectionTitle prefix="// 01" :subtitle="$t('home.skills_title')">
        {{ $t('home.skills_title') }}
      </SectionTitle>
    </ScrollReveal>

    <ScrollReveal>
      <div class="skill-categories">
        <div class="skill-group">
          <h3 class="skill-label">Languages</h3>
          <div class="skill-tags">
            <SkillTag>Java</SkillTag>
            <SkillTag>Python</SkillTag>
            <SkillTag>SQL</SkillTag>
          </div>
        </div>
        <div class="skill-group">
          <h3 class="skill-label">Backend & AI</h3>
          <div class="skill-tags">
            <SkillTag variant="primary">Spring Boot</SkillTag>
            <SkillTag variant="primary">Spring Cloud</SkillTag>
            <SkillTag variant="primary">Spring AI</SkillTag>
            <SkillTag variant="primary">LangChain4j</SkillTag>
            <SkillTag variant="primary">MyBatis-Plus</SkillTag>
            <SkillTag variant="primary">LangChain Python</SkillTag>
          </div>
        </div>
        <div class="skill-group">
          <h3 class="skill-label">AI</h3>
          <div class="skill-tags">
            <SkillTag variant="accent">RAG</SkillTag>
            <SkillTag variant="accent">MCP</SkillTag>
            <SkillTag variant="accent">Agent</SkillTag>
            <SkillTag variant="accent">Tool Calling</SkillTag>
          </div>
        </div>
        <div class="skill-group">
          <h3 class="skill-label">Frontend</h3>
          <div class="skill-tags">
            <SkillTag>Vue3</SkillTag>
            <SkillTag>Element Plus</SkillTag>
            <SkillTag>Streamlit</SkillTag>
          </div>
        </div>
        <div class="skill-group">
          <h3 class="skill-label">Databases & Middleware</h3>
          <div class="skill-tags">
            <SkillTag>MySQL</SkillTag>
            <SkillTag>Redis</SkillTag>
            <SkillTag>MongoDB</SkillTag>
            <SkillTag>Elasticsearch</SkillTag>
            <SkillTag>RabbitMQ</SkillTag>
          </div>
        </div>
        <div class="skill-group">
          <h3 class="skill-label">Core Java</h3>
          <div class="skill-tags">
            <SkillTag>JVM</SkillTag>
            <SkillTag>Collections</SkillTag>
            <SkillTag>Multithreading</SkillTag>
            <SkillTag>IO</SkillTag>
            <SkillTag>Stream API</SkillTag>
            <SkillTag>Reactive</SkillTag>
          </div>
        </div>
        <div class="skill-group">
          <h3 class="skill-label">Tools</h3>
          <div class="skill-tags">
            <SkillTag>Git</SkillTag>
            <SkillTag>Maven</SkillTag>
            <SkillTag>Docker</SkillTag>
            <SkillTag>Linux</SkillTag>
          </div>
        </div>
      </div>
    </ScrollReveal>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import ParticleAnimation from '@/components/ParticleAnimation.vue'
import MouseGlow from '@/components/MouseGlow.vue'
import SkillTag from '@/components/SkillTag.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import ScrollReveal from '@/components/ScrollReveal.vue'
import { useTypewriter } from '@/composables/useTypewriter.js'

const typedPhrases = [
  'AI 工程化落地 · 分布式系统 · 多智能体架构',
  'Spring AI · RAG · Agent · MCP',
  'SpringBoot · Spring Cloud · Elasticsearch',
  '高性能 · 高可用 · 极致体验'
]

const { currentText: typedText, isDeleting } = useTypewriter(typedPhrases, {
  typeSpeed: 50,
  deleteSpeed: 25,
  pauseAfter: 3000,
  pauseBefore: 400
})

const animatedStats = ref([0, 0, 0, 0])
const statTargets = [20, 300, 80, 2]

function animateStats() {
  const duration = 2000
  const startTime = performance.now()
  const startValues = [0, 0, 0, 0]

  function step(now) {
    const elapsed = now - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)

    animatedStats.value = startValues.map((s, i) =>
      Math.round(s + (statTargets[i] - s) * eased)
    )

    if (progress < 1) {
      requestAnimationFrame(step)
    }
  }

  requestAnimationFrame(step)
}

onMounted(() => {
  typedPhrases[0] = typedPhrases[0]

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        animateStats()
        observer.disconnect()
      }
    },
    { threshold: 0.3 }
  )

  const statsSection = document.querySelector('.stats-section')
  if (statsSection) observer.observe(statsSection)
})
</script>

<style>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 0 24px;
  padding-top: 64px;
  position: relative;
}

.hero-inner {
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-left {
  animation: fadeInUp 0.8s ease;
}

.hero-greeting {
  font-family: var(--font-mono);
  font-size: 14px;
  color: var(--accent-primary);
  margin-bottom: 12px;
  letter-spacing: 1px;
}

.hero-name {
  font-size: 56px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--text-primary), var(--accent-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
  margin-bottom: 12px;
}

.hero-title {
  font-family: var(--font-mono);
  font-size: 16px;
  color: var(--accent-secondary);
  margin-bottom: 16px;
}

.hero-subtitle {
  font-size: 17px;
  color: var(--text-secondary);
  max-width: 440px;
  line-height: 1.7;
  margin-bottom: 32px;
  min-height: 54px;
}

.typing-text {
  color: var(--text-primary);
}

.typing-cursor {
  color: var(--accent-primary);
  font-weight: 300;
}

.typing-cursor.blink {
  animation: cursorBlink 0.8s infinite;
}

@keyframes cursorBlink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.hero-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.btn {
  padding: 12px 28px;
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: all var(--transition);
  border: none;
  display: inline-block;
}

.btn-primary {
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  color: #fff;
}

.btn-primary:hover {
  box-shadow: 0 0 24px var(--accent-glow);
  transform: translateY(-2px);
  color: #fff;
}

.btn-outline {
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-primary);
}

.btn-outline:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  box-shadow: 0 0 16px rgba(167, 139, 250, 0.15);
}

.hero-right {
  height: 480px;
  position: relative;
  animation: fadeIn 1s ease 0.3s both;
}

.particle-wrap {
  position: absolute;
  inset: 0;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background:
    radial-gradient(ellipse at 30% 50%, rgba(167, 139, 250, 0.06) 0%, transparent 60%),
    radial-gradient(ellipse at 70% 50%, rgba(244, 114, 182, 0.04) 0%, transparent 60%);
}

.stats-section {
  padding: 0 24px 60px;
}

.stats-grid {
  max-width: 900px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.stat-item {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 28px 20px;
  text-align: center;
  transition: all var(--transition);
}

.stat-item:hover {
  border-color: var(--accent-primary);
  box-shadow: 0 0 20px rgba(167, 139, 250, 0.1);
}

.stat-number {
  display: block;
  font-family: var(--font-mono);
  font-size: 32px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 6px;
}

.stat-label {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.skills-section {
  padding: 80px 24px;
}

.skill-categories {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.skill-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skill-label {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 2px;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (max-width: 768px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 40px;
    text-align: center;
  }

  .hero-name {
    font-size: 36px;
  }

  .hero-subtitle {
    margin: 0 auto 32px;
    max-width: 100%;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-right {
    height: 280px;
    order: -1;
  }

  .stats-grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
