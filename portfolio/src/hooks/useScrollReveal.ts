import { useEffect, useRef, useState } from 'react'

export function useScrollReveal(margin = '-48px') {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect() } },
      { rootMargin: margin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [margin])

  return { ref, visible }
}
