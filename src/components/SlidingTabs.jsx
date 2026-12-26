import { useEffect, useLayoutEffect, useRef } from 'react'

// Tabs sliding: la pastilla se mueve hasta la opción activa
export default function SlidingTabs({ label, options, value, onChange, className = '' }) {
  const bar = useRef(null)
  const pill = useRef(null)
  const placed = useRef(false)

  function place(animate) {
    const tab = bar.current.querySelector('[aria-pressed="true"]')
    const { style } = pill.current
    if (!animate) style.transition = 'none'
    style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`
    style.width = `${tab.offsetWidth}px`
    style.height = `${tab.offsetHeight}px`
    if (!animate) {
      void pill.current.offsetWidth
      style.transition = ''
    }
  }

  useLayoutEffect(() => {
    place(placed.current)
    placed.current = true
  }, [value])

  // Al cambiar el ancho o cargar la tipografía se acomoda sin animar
  useEffect(() => {
    const sizes = new ResizeObserver(() => place(false))
    sizes.observe(bar.current)
    return () => sizes.disconnect()
  }, [])

  return (
    <div className={`t-tabs ${className}`} role="group" aria-label={label} ref={bar}>
      <span className="t-tabs-pill" aria-hidden="true" ref={pill} />
      {options.map((name, i) => (
        <button key={name} className="t-tab t-press" type="button" aria-pressed={i === value} onClick={() => onChange(i)}>
          {name}
        </button>
      ))}
    </div>
  )
}
