import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Text states swap + card resize: cambia el texto y acompaña con el alto
export default function SwapText({ text }) {
  const box = useRef(null)
  const line = useRef(null)
  const [shown, setShown] = useState(text)

  useEffect(() => {
    if (text === shown) return
    const el = line.current
    el.classList.add('is-exit')
    const dur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--text-swap-dur')) || 150
    const id = setTimeout(() => setShown(text), dur)
    return () => {
      clearTimeout(id)
      el.classList.remove('is-exit')
    }
  }, [text, shown])

  useLayoutEffect(() => {
    const el = line.current
    el.classList.add('is-enter-start')
    void el.offsetHeight
    el.classList.remove('is-enter-start')
  }, [shown])

  useEffect(() => {
    const sizes = new ResizeObserver(() => { box.current.style.height = `${line.current.offsetHeight}px` })
    sizes.observe(line.current)
    return () => sizes.disconnect()
  }, [])

  return <span className="swap t-resize" ref={box}><span className="t-text-swap" ref={line}>{shown}</span></span>
}
