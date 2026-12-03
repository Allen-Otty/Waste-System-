import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type Props = { text: string; className?: string }

export default function MagneticWord({ text, className = '' }: Props) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([])
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const container = containerRef.current
    if (!container || reducedMotion) return

    let frame = 0
    let width = 0
    let height = 0
    let pointer: { x: number; y: number } | null = null
    let lastRealPointer = 0
    const positions = text.split('').map(() => ({ x: 0, y: 0 }))
    const centres: { x: number; y: number }[] = []

    const measure = () => {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height
      centres.length = 0
      lettersRef.current.forEach((letter) => {
        if (!letter) return
        centres.push({
          x: letter.offsetLeft + letter.offsetWidth / 2,
          y: letter.offsetTop + letter.offsetHeight / 2
        })
      })
    }

    const setPointer = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect()
      pointer = { x: clientX - rect.left, y: clientY - rect.top }
      lastRealPointer = performance.now()
    }
    const onMouseMove = (event: MouseEvent) => setPointer(event.clientX, event.clientY)
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) setPointer(touch.clientX, touch.clientY)
    }
    const onMouseLeave = () => { pointer = null; lastRealPointer = 0 }

    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(container)
    window.addEventListener('resize', measure)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('blur', onMouseLeave)

    const start = performance.now()
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000
      const idle = !pointer || now - lastRealPointer > 1200
      const active = idle
        ? { x: width * (0.5 + 0.42 * Math.sin(elapsed * 0.7)), y: height * (0.5 + 0.22 * Math.sin(elapsed * 1.3)) }
        : pointer!

      lettersRef.current.forEach((letter, index) => {
        if (!letter) return
        const centre = centres[index]
        if (!centre) return
        const dx = active.x - centre.x
        const dy = active.y - centre.y
        const distance = Math.hypot(dx, dy)
        const strength = distance < 140 ? ((140 - distance) / 140) * 18 : 0
        const targetX = distance ? (dx / distance) * strength : 0
        const targetY = distance ? (dy / distance) * strength : 0
        positions[index].x += (targetX - positions[index].x) * 0.12
        positions[index].y += (targetY - positions[index].y) * 0.12
        letter.style.transform = `translate3d(${positions[index].x}px, ${positions[index].y}px, 0)`
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('blur', onMouseLeave)
    }
  }, [reducedMotion, text])

  return (
    <span ref={containerRef} className={`relative inline-block whitespace-nowrap ${className}`}>
      {text.split('').map((character, index) => (
        <span key={`${character}-${index}`} aria-hidden="true" className="anim-letter inline-block" style={{ animationDelay: `${index * 75}ms` }}>
          <span ref={(node) => { lettersRef.current[index] = node }} className="inline-block will-change-transform">{character}</span>
        </span>
      ))}
    </span>
  )
}