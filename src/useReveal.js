import { useEffect, useRef, useState } from 'react'

// Lightweight IntersectionObserver hook that adds an "in-view" state
// once an element scrolls into the viewport, used to drive the
// `.reveal` fade/rise treatment across sections.
export default function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}
