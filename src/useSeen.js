import { useEffect, useRef, useState } from 'react'

// Pasa a true la primera vez que el elemento entra en pantalla
export default function useSeen() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setSeen(true)
      io.disconnect()
    }, { rootMargin: '-25% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return [ref, seen]
}
