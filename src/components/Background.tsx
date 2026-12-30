import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  color: string
}

export function Background() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return
    }

    let width = 0
    let height = 0
    let animationFrame = 0
    let isRunning = false
    let particles: Particle[] = []
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')

    const center = { x: 0, y: 0 }
    let pointer: { x: number; y: number } | null = null
    let lastFrame = 0

    const followPointer = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY }
    }

    const resetPointer = () => {
      pointer = null
    }

    const createParticles = () => {
      width = window.innerWidth
      height = window.innerHeight
      const scale = Math.min(window.devicePixelRatio, 2)
      canvas.width = width * scale
      canvas.height = height * scale
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      context.setTransform(scale, 0, 0, scale, 0, 0)
      center.x = width / 2
      center.y = height / 2

      const count = Math.min(700, Math.max(80, Math.round(width * height / 3400)))
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 22,
        vy: (Math.random() - 0.5) * 22,
        color: index % 9 === 0 ? '#ff4d67' : '#479eda',
      }))
    }

    const draw = (now = performance.now()) => {
      const dt = isRunning ? Math.min((now - lastFrame) / 1000, 0.05) : 0
      lastFrame = now
      const ease = 1 - Math.exp(-14 * dt)
      center.x += ((pointer?.x ?? width / 2) - center.x) * ease
      center.y += ((pointer?.y ?? height / 2) - center.y) * ease
      const radius = Math.min(430, width * 0.48)
      const reach = Math.min(106, radius * 0.45)
      const nearby: { x: number; y: number; intensity: number }[] = []
      context.fillStyle = '#1a1a1a'
      context.fillRect(0, 0, width, height)
      context.strokeStyle = '#499ee1'

      particles.forEach((particle, index) => {
        particle.x = (particle.x + particle.vx * dt + width) % width
        particle.y = (particle.y + particle.vy * dt + height) % height
        const dx = particle.x - center.x
        const dy = particle.y - center.y
        const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / radius)
        const offset = 1.4 * proximity ** 3
        const x = particle.x + dx * offset
        const y = particle.y + dy * offset

        if (proximity > 0) {
          const intensity = Math.min(1, proximity * 1.6)
          for (const point of nearby) {
            const distance = Math.hypot(x - point.x, y - point.y)
            if (distance >= reach) continue
            context.globalAlpha = 0.75 * intensity * point.intensity * Math.sqrt(1 - distance / reach)
            context.beginPath()
            context.moveTo(point.x, point.y)
            context.lineTo(x, y)
            context.stroke()
          }
          nearby.push({ x, y, intensity })
        }

        context.beginPath()
        context.arc(x, y, 0.55 + (index % 5) * 0.2, 0, Math.PI * 2)
        context.fillStyle = particle.color
        context.globalAlpha = 0.6
        context.fill()
      })

      context.globalAlpha = 1
      if (isRunning) {
        animationFrame = requestAnimationFrame(draw)
      }
    }

    const start = () => {
      if (isRunning || document.hidden || motionPreference.matches) {
        return
      }

      isRunning = true
      draw()
    }

    const stop = () => {
      isRunning = false
      cancelAnimationFrame(animationFrame)
    }

    const handleVisibility = () => {
      if (document.hidden) {
        stop()
      } else {
        start()
      }
    }

    const handleMotionPreference = () => {
      stop()
      draw()
      start()
    }

    const handleResize = () => {
      createParticles()
      if (motionPreference.matches) {
        draw()
      }
    }

    createParticles()
    if (motionPreference.matches) {
      draw()
    } else {
      start()
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', followPointer)
    document.addEventListener('pointerleave', resetPointer)
    document.addEventListener('visibilitychange', handleVisibility)
    motionPreference.addEventListener('change', handleMotionPreference)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', followPointer)
      document.removeEventListener('pointerleave', resetPointer)
      document.removeEventListener('visibilitychange', handleVisibility)
      motionPreference.removeEventListener('change', handleMotionPreference)
      stop()
    }
  }, [])

  return <canvas className="particle-canvas" ref={canvasRef} aria-hidden="true" />
}
