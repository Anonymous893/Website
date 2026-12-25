import { useEffect, useRef } from 'react'
import { useColorModeValue } from '@chakra-ui/react'

const RainBg = () => {
  const canvasRef = useRef(null)
  const dropColor = useColorModeValue(
    'rgba(107, 76, 59, 0.2)',   // subtle warm brown in light mode
    'rgba(129, 230, 217, 0.16)' // subtle teal in dark mode
  )

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const dropCount = width < 600 ? 40 : 85
    const drops = Array.from({ length: dropCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 10 + Math.random() * 14,
      speed: 4 + Math.random() * 4
    }))

    let reqId
    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.strokeStyle = dropColor
      ctx.lineWidth = 1
      ctx.lineCap = 'round'

      ctx.beginPath()
      for (const d of drops) {
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x - 1.5, d.y + d.len)
        d.y += d.speed
        d.x -= 0.6

        if (d.y > height) {
          d.y = -d.len
          d.x = Math.random() * (width + 40)
        }
      }
      ctx.stroke()

      reqId = requestAnimationFrame(draw)
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)
    draw()

    return () => {
      cancelAnimationFrame(reqId)
      window.removeEventListener('resize', handleResize)
    }
  }, [dropColor])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  )
}

export default RainBg