import { useEffect, useRef, useState } from 'react'

export default function CountUp({ value, decimals = 1, duration = 800, suffix = '' }) {
  const [display, setDisplay] = useState(0)
  const startRef = useRef(null)
  const rafRef = useRef(null)
  const prevValue = useRef(value)

  useEffect(() => {
    const start = prevValue.current
    const end = value
    prevValue.current = value

    if (start === end) {
      setDisplay(end)
      return
    }

    const startTime = performance.now()

    function tick(now) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(start + (end - start) * eased)
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [value, duration])

  return (
    <span className="count-animate">
      {Number(display).toFixed(decimals)}{suffix}
    </span>
  )
}
