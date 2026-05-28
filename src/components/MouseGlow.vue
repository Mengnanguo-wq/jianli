<template>
  <div ref="glowRef" class="mouse-glow">
    <div class="glow-orb" :style="orbStyle"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const glowRef = ref(null)
const mouseX = ref(-200)
const mouseY = ref(-200)

const orbStyle = ref({
  transform: 'translate(-200px, -200px)',
  opacity: 0
})

let raf = null
let targetX = -200
let targetY = -200
let currentX = -200
let currentY = -200

function onMouseMove(e) {
  const rect = glowRef.value?.parentElement?.getBoundingClientRect()
  if (rect) {
    targetX = e.clientX - rect.left
    targetY = e.clientY - rect.top
  }
}

function onMouseLeave() {
  targetX = -200
  targetY = -200
}

function animate() {
  currentX += (targetX - currentX) * 0.08
  currentY += (targetY - currentY) * 0.08

  const isVisible = targetX > -100
  orbStyle.value = {
    transform: `translate(${currentX}px, ${currentY}px)`,
    opacity: isVisible ? 1 : 0
  }

  raf = requestAnimationFrame(animate)
}

onMounted(() => {
  raf = requestAnimationFrame(animate)
  window.addEventListener('mousemove', onMouseMove)
  glowRef.value?.parentElement?.addEventListener('mouseleave', onMouseLeave)
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('mousemove', onMouseMove)
})
</script>

<style>
.mouse-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  overflow: hidden;
}

.glow-orb {
  position: absolute;
  top: -200px;
  left: -200px;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.12) 0%, rgba(244, 114, 182, 0.06) 40%, transparent 70%);
  transition: opacity 0.4s ease;
  will-change: transform;
}
</style>
