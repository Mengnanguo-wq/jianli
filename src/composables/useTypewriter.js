import { ref, onMounted, onUnmounted } from 'vue'

export function useTypewriter(phrases, { typeSpeed = 60, deleteSpeed = 30, pauseAfter = 2000, pauseBefore = 500 } = {}) {
  const currentText = ref(phrases[0] || '')
  const isTyping = ref(false)
  const isDeleting = ref(false)

  let phraseIndex = 1
  let charIndex = (phrases[0] || '').length
  let timer = null
  let paused = false

  function tick() {
    if (paused) return

    const currentPhrase = phrases[phraseIndex % phrases.length]

    if (!isDeleting.value) {
      if (charIndex < currentPhrase.length) {
        charIndex++
        currentText.value = currentPhrase.substring(0, charIndex)
        timer = setTimeout(tick, typeSpeed + Math.random() * 40)
      } else {
        isTyping.value = false
        paused = true
        setTimeout(() => {
          paused = false
          isDeleting.value = true
          tick()
        }, pauseAfter)
      }
    } else {
      if (charIndex > 0) {
        charIndex--
        currentText.value = currentPhrase.substring(0, charIndex)
        timer = setTimeout(tick, deleteSpeed)
      } else {
        isDeleting.value = false
        isTyping.value = true
        phraseIndex++
        paused = true
        setTimeout(() => {
          paused = false
          tick()
        }, pauseBefore)
      }
    }
  }

  onMounted(() => {
    paused = true
    setTimeout(() => {
      paused = false
      isDeleting.value = true
      tick()
    }, pauseAfter)
  })

  onUnmounted(() => {
    paused = true
    if (timer) clearTimeout(timer)
  })

  return { currentText, isTyping, isDeleting }
}
