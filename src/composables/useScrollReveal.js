import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollReveal() {
  const isVisible = ref(true)
  const hasRevealed = ref(false)

  if (typeof window === 'undefined') {
    return { isVisible, element: ref(null) }
  }

  const element = ref(null)
  let observer = null

  onMounted(() => {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRevealed.value) {
          hasRevealed.value = true
          isVisible.value = true
          if (observer && entry.target) {
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    )

    if (element.value) {
      observer.observe(element.value)
    }
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })

  return { isVisible, element }
}
