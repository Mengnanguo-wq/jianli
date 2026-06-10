<template>
  <nav class="navbar" :class="{ scrolled, open: mobileOpen }">
    <div class="nav-inner">
      <router-link to="/" class="nav-logo" @click="mobileOpen = false">
        <span class="logo-bracket">{</span>
        <span class="logo-text">GFL</span>
        <span class="logo-bracket">}</span>
      </router-link>

      <div class="nav-links" :class="{ open: mobileOpen }">
        <template v-for="item in navItems" :key="item.path">
          <a
            v-if="item.external"
            :href="item.external"
            target="_blank"
            rel="noopener noreferrer"
            @click="mobileOpen = false"
          >
            {{ $t(item.labelKey) }}
            <span class="external-icon">↗</span>
          </a>
          <router-link
            v-else
            :to="item.path"
            :class="{ active: $route.path === item.path }"
            @click="mobileOpen = false"
          >
            {{ $t(item.labelKey) }}
          </router-link>
        </template>
      </div>

      <div class="nav-actions">
        <button class="lang-toggle" @click="toggleLang">
          {{ currentLang === 'zh' ? 'EN' : 'ZH' }}
        </button>
        <button class="hamburger" @click="mobileOpen = !mobileOpen">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

const scrolled = ref(false)
const mobileOpen = ref(false)

const currentLang = computed(() => locale.value)

const navItems = [
  { path: '/', labelKey: 'nav.home' },
  { path: '/projects', labelKey: 'nav.projects' },
  { path: '/blog', labelKey: 'nav.blog', external: 'https://guofolin-blog.pages.dev' },
  { path: '/github', labelKey: 'nav.github' },
  { path: '/about', labelKey: 'nav.about' },
  { path: '/contact', labelKey: 'nav.contact' }
]

function toggleLang() {
  const next = locale.value === 'zh' ? 'en' : 'zh'
  locale.value = next
  localStorage.setItem('lang', next)
}

if (typeof window !== 'undefined') {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 50
  })
}
</script>

<style>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 0 24px;
  transition: background var(--transition), box-shadow var(--transition);
}

.navbar.scrolled {
  background: rgba(11, 17, 32, 0.85);
  backdrop-filter: blur(12px);
  box-shadow: 0 1px 0 var(--border-color);
}

.nav-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.nav-logo {
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 2px;
}

.logo-bracket {
  color: var(--accent-primary);
}

.logo-text {
  background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  gap: 32px;
}

.nav-links a {
  font-size: 14px;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 4px 0;
  position: relative;
  transition: color var(--transition);
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent-primary);
  transition: width var(--transition);
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--text-primary);
}

.nav-links a.active::after {
  width: 100%;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.lang-toggle {
  background: none;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  padding: 4px 12px;
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: 12px;
  cursor: pointer;
  transition: all var(--transition);
}

.lang-toggle:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.external-icon {
  font-size: 11px;
  margin-left: 2px;
  opacity: 0.6;
}

.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.hamburger span {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--text-primary);
  transition: all var(--transition);
}

@media (max-width: 768px) {
  .nav-links {
    position: fixed;
    top: 64px;
    left: 0;
    right: 0;
    background: rgba(11, 17, 32, 0.95);
    backdrop-filter: blur(12px);
    flex-direction: column;
    align-items: center;
    gap: 0;
    padding: 0;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease, padding 0.3s ease;
  }

  .nav-links.open {
    max-height: 400px;
    padding: 16px 0;
  }

  .nav-links a {
    padding: 12px 24px;
    width: 100%;
    text-align: center;
  }

  .hamburger {
    display: flex;
  }
}
</style>
