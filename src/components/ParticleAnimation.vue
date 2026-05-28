<template>
  <canvas ref="canvas" class="particle-canvas"></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvas = ref(null)
let animationId = null

onMounted(() => {
  const cvs = canvas.value
  const ctx = cvs.getContext('2d')

  let w, h
  const particles = []
  const particleCount = 100
  const connectionDist = 140
  const glowNodes = []

  function resize() {
    const rect = cvs.parentElement.getBoundingClientRect()
    w = cvs.width = rect.width
    h = cvs.height = rect.height
  }

  resize()
  window.addEventListener('resize', resize)

  const colors = [
    { r: 167, g: 139, b: 250 }, // purple
    { r: 244, g: 114, b: 182 }, // pink
    { r: 56, g: 189, b: 248 },  // cyan
    { r: 192, g: 132, b: 252 }  // light purple
  ]

  class GlowNode {
    constructor() {
      this.x = Math.random() * w
      this.y = Math.random() * h
      this.radius = Math.random() * 3 + 2
      this.pulseSpeed = Math.random() * 0.02 + 0.01
      this.pulseOffset = Math.random() * Math.PI * 2
      this.color = colors[Math.floor(Math.random() * colors.length)]
      this.vx = (Math.random() - 0.5) * 0.15
      this.vy = (Math.random() - 0.5) * 0.15
    }

    update() {
      this.x += this.vx
      this.y += this.vy

      if (this.x < 0 || this.x > w) this.vx *= -1
      if (this.y < 0 || this.y > h) this.vy *= -1
    }

    draw(timestamp) {
      const pulse = Math.sin(timestamp * this.pulseSpeed + this.pulseOffset) * 0.5 + 0.5
      const r = this.radius + pulse * 2

      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, r * 4)
      const { r: cr, g: cg, b: cb } = this.color
      gradient.addColorStop(0, `rgba(${cr},${cg},${cb},${0.6 + pulse * 0.3})`)
      gradient.addColorStop(0.5, `rgba(${cr},${cg},${cb},0.1)`)
      gradient.addColorStop(1, 'rgba(0,0,0,0)')

      ctx.beginPath()
      ctx.arc(this.x, this.y, r * 4, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()
    }
  }

  class Particle {
    constructor() {
      this.reset()
      this.y = Math.random() * h
    }

    reset() {
      this.x = Math.random() * w
      this.y = -10
      this.vx = (Math.random() - 0.5) * 0.5
      this.vy = Math.random() * 0.35 + 0.08
      this.radius = Math.random() * 1.8 + 0.8
      this.opacity = Math.random() * 0.4 + 0.15
      this.color = colors[Math.floor(Math.random() * colors.length)]
    }

    update() {
      this.x += this.vx
      this.y += this.vy

      if (this.y > h + 10) this.reset()
      if (this.x < -10) this.x = w + 10
      if (this.x > w + 10) this.x = -10
    }

    draw() {
      const { r: cr, g: cg, b: cb } = this.color
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${cr},${cg},${cb},${this.opacity})`
      ctx.fill()
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle())
  }

  for (let i = 0; i < 6; i++) {
    glowNodes.push(new GlowNode())
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < connectionDist) {
          const opacity = (1 - dist / connectionDist) * 0.12
          const midX = (particles[i].x + particles[j].x) / 2
          const gradient = ctx.createLinearGradient(
            particles[i].x, particles[i].y,
            particles[j].x, particles[j].y
          )
          const ci = particles[i].color
          const cj = particles[j].color
          gradient.addColorStop(0, `rgba(${ci.r},${ci.g},${ci.b},${opacity})`)
          gradient.addColorStop(1, `rgba(${cj.r},${cj.g},${cj.b},${opacity})`)

          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.strokeStyle = gradient
          ctx.lineWidth = 0.4
          ctx.stroke()
        }
      }
    }
  }

  function animate(timestamp) {
    ctx.clearRect(0, 0, w, h)

    ctx.fillStyle = 'rgba(11, 17, 32, 0.15)'
    ctx.fillRect(0, 0, w, h)

    for (const node of glowNodes) {
      node.update()
      node.draw(timestamp)
    }

    for (const p of particles) {
      p.update()
      p.draw()
    }

    drawConnections()
    animationId = requestAnimationFrame(animate)
  }

  animationId = requestAnimationFrame(animate)

  onUnmounted(() => {
    cancelAnimationFrame(animationId)
    window.removeEventListener('resize', resize)
  })
})
</script>

<style>
.particle-canvas {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
