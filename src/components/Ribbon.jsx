import { useEffect, useRef } from 'react'

/*
  La cinta de Flow Line.
  Cada forma es una lista de puntos [x, y, ancho] que se suaviza con una spline.
  `tangled` la lleva a un nudo; al soltarla se desenreda de punta a punta.
*/

const N = 380
const TAU = Math.PI * 2

// Línea central del logo, medida sobre el original (762 × 327)
const LOGO = [
  [330, 115, 0], [265, 62, 11], [155, 24, 18], [52, 72, 24], [17, 160, 27],
  [55, 257, 30], [155, 300, 33], [270, 248, 37], [380, 160, 41], [490, 70, 38],
  [600, 25, 34], [702, 66, 29], [740, 160, 27], [700, 260, 23], [600, 300, 17],
  [510, 270, 10], [433, 207, 0],
]

function spline(points) {
  const out = []
  const last = points.length - 1
  for (let i = 0; i < N; i++) {
    const f = (i / (N - 1)) * last
    const k = Math.min(Math.floor(f), last - 1)
    const t = f - k
    const p = [points[Math.max(k - 1, 0)], points[k], points[k + 1], points[Math.min(k + 2, last)]]
    out.push([0, 1, 2].map((c) => {
      const [a, b, d, e] = p.map((q) => q[c])
      return 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t)
    }))
  }
  return out
}

// Redondea los quiebres que quedan entre los puntos de control
function smooth(points, rounds) {
  let now = points
  for (let n = 0; n < rounds; n++) {
    now = now.map((p, i) => (i && i < N - 1
      ? p.map((v, c) => v / 2 + (now[i - 1][c] + now[i + 1][c]) / 4)
      : p))
  }
  return now
}

const SHAPES = {
  logo(w, h) {
    const pad = Math.max(24, w * 0.035)
    const sx = (w - pad * 2) / 723
    const sy = Math.min((h - pad * 1.6) / 276, sx * 1.5)
    const oy = (h - 276 * sy) / 2
    const k = Math.min(sx, sy) * (w < 700 ? 1.5 : 1.08)
    return smooth(spline(LOGO.map(([x, y, r]) => [pad + (x - 17) * sx, oy + (y - 24) * sy, r * k])), 120)
  },

  // Entra por la izquierda, da una vuelta y sale por la derecha
  loop(w, h) {
    const r = Math.min(w * 0.05, 62)
    return smooth(spline([
      [-0.08, 0.3], [0.06, 0.62], [0.24, 0.8], [0.44, 0.62], [0.56, 0.3], [0.5, 0.1],
      [0.41, 0.26], [0.48, 0.62], [0.66, 0.8], [0.85, 0.58], [1.08, 0.2],
    ].map(([x, y]) => [x * w, y * h, r])), 120)
  },

  // Nudo → onda → infinito: los tres momentos del trabajo
  process(w, h) {
    const r = Math.max(7, Math.min(w * 0.014, 18))
    const pts = [[-0.04 * w, h * 0.5, r]]
    for (let i = 0; i <= 26; i++) {
      const t = i / 26
      pts.push([
        w * (0.05 + 0.17 * t + 0.055 * Math.sin(t * TAU * 4.05)),
        h * (0.5 + 0.36 * Math.sin(t * TAU * 3.1 + 0.6)),
        r,
      ])
    }
    for (let i = 0; i < 14; i++) {
      const t = i / 14
      pts.push([w * (0.285 + 0.515 * t), h * (0.5 - 0.3 * Math.cos((1 - t) * TAU * 1.5)), r])
    }
    // Entra al infinito por arriba del lazo izquierdo y da la vuelta completa
    for (let i = 0; i <= 22; i++) {
      const a = -2.2 + (i / 22) * (TAU - 0.4)
      const d = 1 + Math.sin(a) ** 2
      pts.push([
        w * 0.845 + (w * 0.125 * Math.cos(a)) / d,
        h * 0.5 - (h * 1.05 * Math.sin(a) * Math.cos(a)) / d,
        r * Math.min(1, (22 - i) / 5),
      ])
    }
    return smooth(spline(pts), 14)
  },
}

function knot(w, h) {
  const out = []
  const rx = Math.min(w * 0.4, h * 1.05)
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1)
    out.push([
      w * 0.5 + rx * (0.62 * Math.sin(t * TAU * 3.2 + 0.4) + 0.38 * Math.sin(t * TAU * 7.1 + 2)),
      h * 0.5 + h * 0.42 * (0.66 * Math.sin(t * TAU * 4.3 + 1.1) + 0.34 * Math.cos(t * TAU * 6.4)),
    ])
  }
  return out
}

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const clamp = (t) => Math.max(0, Math.min(1, t))
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))

export default function Ribbon({
  shape = 'logo', tangled = false, text = '', ground, light, shade, ink = '#121a24', className = '',
}) {
  const ref = useRef(null)
  const target = useRef(tangled ? 0 : 1)
  const wake = useRef(() => {})

  useEffect(() => {
    target.current = tangled ? 0 : 1
    wake.current()
  }, [tangled])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const A = hex(light)
    const B = hex(shade)
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, on: 0, to: 0 }
    let w = 0, h = 0, tidy = [], messy = [], glyphs = [], size = 0, run = 0
    let p = target.current
    let drift = 0, raf = 0, before = 0, visible = false

    function measure() {
      const box = canvas.getBoundingClientRect()
      if (!box.width || !box.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = box.width
      h = box.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      tidy = SHAPES[shape](w, h)
      messy = knot(w, h)
      size = Math.max(...tidy.map((q) => q[2])) * 0.5
      ctx.font = `600 ${size}px "Funnel Display Variable", sans-serif`
      glyphs = [...text].map((ch) => ({ ch, w: ctx.measureText(ch).width }))
      run = glyphs.reduce((sum, g) => sum + g.w, 0)
    }

    function points(time) {
      const out = []
      for (let i = 0; i < N; i++) {
        const t = i / (N - 1)
        const k = ease(clamp(p * 1.7 - t * 0.7))
        const [x1, y1, r] = tidy[i]
        const [x0, y0] = messy[i]
        const sway = still ? 0 : Math.sin(time * 0.0007 + t * 9) * h * 0.007
        let x = x0 + (x1 - x0) * k
        let y = y0 + (y1 - y0) * k + sway
        if (mouse.on > 0.01) {
          const dx = x - mouse.x
          const dy = y - mouse.y
          const d = Math.hypot(dx, dy) || 1
          const push = mouse.on * 34 * Math.exp(-(d * d) / 16000)
          x += (dx / d) * push
          y += (dy / d) * push
        }
        const loose = Math.max(size * 1.1, 6) * Math.min(1, i / 34, (N - 1 - i) / 34)
        out.push([x, y, loose + (r - loose) * k])
      }
      return out
    }

    function draw(time) {
      if (!w) return
      ctx.clearRect(0, 0, w, h)
      const pts = points(time)
      const dist = [0]
      for (let i = 1; i < N; i++) {
        dist.push(dist[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
      }

      // El texto viaja sobre la cinta y se dibuja a la par, para que los cruces lo tapen
      let gi = 0, gs = 0, seg = 1
      if (run) {
        gs = (drift % run) - run
        while (gs + glyphs[gi].w < 0) {
          gs += glyphs[gi].w
          gi = (gi + 1) % glyphs.length
        }
      }
      const letters = (limit) => {
        while (run && gs < limit) {
          const g = glyphs[gi]
          const s = gs + g.w / 2
          gs += g.w
          gi = (gi + 1) % glyphs.length
          if (s < 0 || s >= dist[N - 1] || g.ch === ' ') continue
          while (seg < N - 1 && dist[seg] < s) seg++
          const a = pts[seg - 1]
          const b = pts[seg]
          const f = (s - dist[seg - 1]) / (dist[seg] - dist[seg - 1] || 1)
          const scale = Math.min(1, (a[2] * 0.56) / size)
          if (scale < 0.42) continue
          ctx.save()
          ctx.translate(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f)
          ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]))
          ctx.scale(scale, scale)
          ctx.fillText(g.ch, -g.w / 2, size * 0.34)
          ctx.restore()
        }
      }

      // Brillo satinado según la dirección, promediado para que no se vean vetas
      const sheen = pts.map((_, i) => {
        const c = pts[Math.max(i - 1, 0)]
        const e = pts[Math.min(i + 1, N - 1)]
        return 0.5 + 0.5 * Math.sin(Math.atan2(e[1] - c[1], e[0] - c[0]) * 2 + 0.9)
      })
      const tone = sheen.map((_, i) => {
        let sum = 0
        let count = 0
        for (let q = Math.max(i - 9, 0); q <= Math.min(i + 9, N - 1); q++) { sum += sheen[q]; count++ }
        const m = sum / count
        return `rgb(${A.map((v, n) => Math.round(v + (B[n] - v) * m)).join()})`
      })

      ctx.fillStyle = ink
      ctx.lineJoin = 'round'
      const step = 2
      for (let i = 0; i < N - 1; i += step) {
        const j = Math.min(i + step, N - 1)
        const a = pts[i]
        const b = pts[j]
        const r = (a[2] + b[2]) / 2
        if (r < 0.4) continue

        // Borde del color del fondo: separa la cinta cuando pasa por encima de sí misma
        ctx.lineCap = 'butt'
        ctx.strokeStyle = ground
        ctx.lineWidth = r + Math.min(12, r * 0.4)
        ctx.beginPath()
        const from = Math.max(i - 2, 0)
        ctx.moveTo(pts[from][0], pts[from][1])
        for (let q = from + 1; q <= j; q++) ctx.lineTo(pts[q][0], pts[q][1])
        ctx.stroke()

        // Repasa los tramos anteriores para tapar lo que el borde les haya mordido
        ctx.lineCap = 'round'
        for (let q = Math.max(i - 6, 0); q < j; q++) {
          ctx.strokeStyle = tone[q]
          ctx.lineWidth = Math.max(0.1, (pts[q][2] + pts[q + 1][2]) / 2)
          ctx.beginPath()
          ctx.moveTo(pts[q][0], pts[q][1])
          ctx.lineTo(pts[q + 1][0], pts[q + 1][1])
          ctx.stroke()
        }

        letters(dist[Math.max(i - 6, 0)] - r - size)
      }
      letters(dist[N - 1])
    }

    function frame(time) {
      // Tiempo real: en equipos lentos tarda lo mismo, con menos cuadros
      const dt = time - (before || time)
      before = time
      const goal = target.current
      if (still) p = goal
      else p += Math.sign(goal - p) * Math.min(Math.abs(goal - p), dt / 2600)
      drift += Math.min(dt, 100) * 0.045
      mouse.x += (mouse.tx - mouse.x) * 0.14
      mouse.y += (mouse.ty - mouse.y) * 0.14
      mouse.on += (mouse.to - mouse.on) * 0.08
      draw(time)
      raf = visible && !still ? requestAnimationFrame(frame) : 0
    }

    function start() {
      if (raf) return
      before = 0
      raf = requestAnimationFrame(frame)
    }
    wake.current = start

    function move(e) {
      const box = canvas.getBoundingClientRect()
      mouse.tx = e.clientX - box.left
      mouse.ty = e.clientY - box.top
      if (mouse.on < 0.02) { mouse.x = mouse.tx; mouse.y = mouse.ty }
      mouse.to = e.pointerType === 'mouse' ? 1 : 0
    }

    const sizes = new ResizeObserver(() => { measure(); start() })
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    sizes.observe(canvas)
    views.observe(canvas)
    document.fonts?.load('600 20px "Funnel Display Variable"').then(() => { measure(); start() })
    if (!still) window.addEventListener('pointermove', move, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      sizes.disconnect()
      views.disconnect()
      window.removeEventListener('pointermove', move)
      wake.current = () => {}
    }
  }, [shape, text, ground, light, shade, ink])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
