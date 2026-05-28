<template>
  <footer class="footer">
    <div class="footer-inner">
      <p class="copyright">{{ $t('footer.copyright') }}</p>
      <p class="built-with">{{ $t('footer.built_with') }}</p>
    </div>
  </footer>
</template>

<style>
.footer {
  border-top: 1px solid var(--border-color);
  padding: 32px 24px;
  margin-top: 80px;
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.copyright {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.built-with {
  font-size: 11px;
  color: var(--text-muted);
}
</style>
