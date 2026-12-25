import { useEffect, useRef } from 'react'
import { useColorModeValue } from '@chakra-ui/react'

const RainBg = () => {
  const canvasRef = useRef(null)
  const dropColor = useColorModeValue(
    'rgba(107, 76, 59, 0.32)',
    'rgba(129, 230, 217, 0.28)'
  )

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = window.innerWidth
    let height = window.innerHeight

    const setSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    setSize()

    const dropCount = width < 600 ? 45 : 90
    const drops = Array.from({ length: dropCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 12 + Math.random() * 14,
      speed: 4 + Math.random() * 4
    }))

    let reqId
    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.strokeStyle = dropColor
      ctx.lineWidth = 1.25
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

    window.addEventListener('resize', setSize)
    draw()

    return () => {
      cancelAnimationFrame(reqId)
      window.removeEventListener('resize', setSize)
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
        zIndex: 1
      }}
    />
  )
}

export default RainBg