
import { useEffect, useRef } from 'react'

function AnimatedBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let width = 0
    let height = 0
    let animationId

    const isMobile = window.innerWidth < 768
    const particleCount = isMobile ? 35 : 75
    const connectionDistance = isMobile ? 105 : 145

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    }

    let particles = []

    const colors = {
      blue: '#438ACB',
      cyan: '#54DCCB',
      gold: '#D6AD62',
    }

    const resizeCanvas = () => {
      const rect = canvas.parentElement.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = rect.width
      height = rect.height

      canvas.width = width * dpr
      canvas.height = height * dpr

      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const createParticles = () => {
      particles = Array.from(
        { length: particleCount },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          radius: Math.random() * 1.7 + 1,
          phase: Math.random() * Math.PI * 2,
        })
      )
    }

    const handleMouseMove = (event) => {
      const rect = canvas.getBoundingClientRect()

      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
      mouse.active = true
    }

    const handleMouseLeave = () => {
      mouse.active = false
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      particles.forEach((particle, index) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > width) {
          particle.vx *= -1
        }

        if (particle.y < 0 || particle.y > height) {
          particle.vy *= -1
        }

        const dx = mouse.x - particle.x
        const dy = mouse.y - particle.y
        const distanceToMouse = Math.sqrt(dx * dx + dy * dy)

        const nearby = mouse.active && distanceToMouse < 150

        const color = nearby
          ? colors.cyan
          : colors.blue

        const pulse =
          1 + Math.sin(Date.now() * 0.002 + particle.phase) * 0.18

        ctx.beginPath()
        ctx.arc(
          particle.x,
          particle.y,
          particle.radius * (nearby ? 1.7 : pulse),
          0,
          Math.PI * 2
        )

        ctx.fillStyle = color
        ctx.globalAlpha = nearby ? 0.95 : 0.55
        ctx.fill()
        ctx.globalAlpha = 1

        // Connect nearby particles
        for (let j = index + 1; j < particles.length; j++) {
          const other = particles[j]

          const lineX = particle.x - other.x
          const lineY = particle.y - other.y
          const distance = Math.sqrt(
            lineX * lineX + lineY * lineY
          )

          if (distance < connectionDistance) {
            const opacity =
              (1 - distance / connectionDistance) * 0.32

            const mouseInfluence =
              mouse.active &&
              distanceToMouse < 150

            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(other.x, other.y)

            ctx.strokeStyle = mouseInfluence
              ? `rgba(84, 220, 203, ${opacity + 0.25})`
              : `rgba(67, 138, 203, ${opacity})`

            ctx.lineWidth = mouseInfluence ? 1.2 : 0.7
            ctx.stroke()
          }
        }

        // Gentle mouse attraction
        if (nearby) {
          particle.vx += dx * 0.000015
          particle.vy += dy * 0.000015
        }

        // Keep particle speed controlled
        particle.vx = Math.max(-0.65, Math.min(0.65, particle.vx))
        particle.vy = Math.max(-0.65, Math.min(0.65, particle.vy))
      })

      animationId = requestAnimationFrame(draw)
    }

    resizeCanvas()
    createParticles()

    const observer = new ResizeObserver(() => {
      resizeCanvas()
    })

    observer.observe(canvas.parentElement)

    canvas.parentElement.addEventListener('mousemove', handleMouseMove)
    canvas.parentElement.addEventListener('mouseleave', handleMouseLeave)

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    if (!reducedMotion.matches) {
      draw()
    }

    return () => {
      cancelAnimationFrame(animationId)
      observer.disconnect()

      canvas.parentElement?.removeEventListener(
        'mousemove',
        handleMouseMove
      )

      canvas.parentElement?.removeEventListener(
        'mouseleave',
        handleMouseLeave
      )
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="animated-network"
      aria-hidden="true"
    />
  )
}

export default AnimatedBackground
