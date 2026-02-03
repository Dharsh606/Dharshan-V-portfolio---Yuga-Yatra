import { useMemo, useRef } from 'react'

type Props = {
  className?: string
  children: React.ReactNode
  /**
   * Soft tilt max angle (degrees). Keep luxury: subtle only.
   */
  max?: number
}

export function TiltCard({ className = '', children, max = 6 }: Props) {
  const ref = useRef<HTMLDivElement | null>(null)
  const maxTilt = useMemo(() => Math.min(10, Math.max(2, max)), [max])

  return (
    <div
      ref={ref}
      className={`card-3d transition-[transform,box-shadow] duration-300 will-change-transform ${className}`}
      onPointerMove={(e) => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        const rx = (0.5 - py) * maxTilt
        const ry = (px - 0.5) * maxTilt
        const dx = px - 0.5
        const dy = py - 0.5
        const distance = Math.sqrt(dx * dx + dy * dy)
        const shadowStrength = 18 + distance * 20

        el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(
          2,
        )}deg) translateY(-2px)`
        el.style.boxShadow = `0 ${shadowStrength}px ${shadowStrength * 2}px rgba(0,0,0,0.55)`
      }}
      onPointerLeave={() => {
        const el = ref.current
        if (!el) return
        el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)'
        el.style.boxShadow = ''
      }}
    >
      {children}
    </div>
  )
}

