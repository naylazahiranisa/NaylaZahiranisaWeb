import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const desktop = window.matchMedia('(min-width: 1024px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!finePointer.matches || !desktop.matches || reduced.matches) return

    setEnabled(true)
    document.documentElement.classList.add('custom-cursor-active')

    const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { x: position.x, y: position.y }
    let scale = 1
    let targetScale = 1
    let hovering = false
    let pressed = false
    let frame = 0
    let visible = false

    const onPointerMove = (event: PointerEvent) => {
      position.x = event.clientX
      position.y = event.clientY
      if (!visible) {
        visible = true
        if (dotRef.current) dotRef.current.style.opacity = '1'
        if (ringRef.current) ringRef.current.style.opacity = '1'
      }
    }

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      hovering = Boolean(
        target?.closest(
          'a, button, [role="button"], [data-cursor="hover"], input, textarea, select, label',
        ),
      )
      targetScale = hovering ? 2.1 : 1
    }

    const onLeave = () => {
      visible = false
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
    }

    const onDown = () => {
      pressed = true
    }
    const onUp = () => {
      pressed = false
    }

    const render = () => {
      ring.x += (position.x - ring.x) * 0.16
      ring.y += (position.y - ring.y) * 0.16

      const pressScale = pressed ? 0.82 : 1
      scale += (targetScale * pressScale - scale) * 0.14

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${scale})`
        ringRef.current.style.backgroundColor = hovering
          ? 'rgba(169, 138, 205, 0.14)'
          : 'rgba(169, 138, 205, 0.05)'
      }

      frame = requestAnimationFrame(render)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.classList.remove('custom-cursor-active')
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[96] h-[5px] w-[5px] rounded-full bg-plum opacity-0"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[95] h-9 w-9 rounded-full border border-deep/40 opacity-0 backdrop-blur-[1px] transition-[background-color] duration-300"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </>
  )
}
