import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './transitions.css'
import './App.css'
import Logo from './components/Logo'
import Ribbon from './components/Ribbon'
import SlidingTabs from './components/SlidingTabs'
import SwapText from './components/SwapText'
import duration from './duration'
import useSeen from './useSeen'
import {
  EMAIL, FLOWS, INSTAGRAM, PHONE, PHONE_LABEL, PROCESS, SERVICES, TOPICS, whatsapp,
} from './content'

const RIBBON_TEXT = 'consulta  →  respuesta  →  presupuesto  →  pedido  →  factura  →  cobro  →  reporte  →  '
const external = { target: '_blank', rel: 'noreferrer' }

function Hero() {
  const [tangled, setTangled] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  // La página abre con el nudo y se desenreda sola
  useEffect(() => {
    const id = setTimeout(() => setTangled(false), 650)
    return () => clearTimeout(id)
  }, [])

  return (
    <section className="hero" id="inicio">
      <header className="nav">
        <a href="#inicio" className="nav-logo"><Logo /></a>
        <nav aria-label="Secciones">
          <a href="#ejemplos">Ejemplos</a>
          <a href="#servicios">Servicios</a>
          <a href="#proceso">Cómo trabajamos</a>
        </nav>
        <a className="button t-press" href="#contacto">Hablemos</a>
      </header>

      <h1>Tu empresa, sin nudos.</h1>

      <div className={`stage t-stagger ${tangled ? 'is-tangled' : 'is-shown'}`}>
        <Ribbon
          className="stage-ribbon" shape="logo" tangled={tangled} text={RIBBON_TEXT}
          ground="#6aa0f4" light="#ffffff" shade="#cfe0fd"
        />
        <p className="stage-left">
          <span className="t-stagger-line">
            Automatizamos la gestión comercial y administrativa. Lo que hoy se carga, se copia y se
            contesta a mano, pasa a fluir solo.
          </span>
        </p>
        <div className="stage-right">
          <span className="t-stagger-line" style={{ '--line': 1 }}>
            <a className="button big t-press" href={whatsapp('Hola Flow Line, quiero automatizar procesos en mi empresa.')} {...external}>
              Escribinos por WhatsApp
            </a>
          </span>
          <span className="t-stagger-line" style={{ '--line': 2 }}>
            <a className="text-link t-learn" href="#ejemplos">
              Ver cómo funciona
              <span className="t-learn-chevron" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" />
                  <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" />
                </svg>
              </span>
            </a>
          </span>
        </div>
        <SlidingTabs
          className="switch" label="Comparar procesos" options={['A mano', 'Con Flow Line']}
          value={tangled ? 0 : 1} onChange={(i) => setTangled(i === 0)}
        />
      </div>
    </section>
  )
}

function Pains() {
  const [sheet, sheetSeen] = useSeen()
  const [chat, chatSeen] = useSeen()

  return (
    <section className="pains">
      <h2>¿Te suena familiar?</h2>

      <article className="pain pain-typo">
        <div className={`sheet t-input-wrap ${sheetSeen ? 'is-error' : ''}`} aria-hidden="true" ref={sheet}>
          <div><span>Papelera Sur</span><span>$ 92.300</span></div>
          <div><span>Transporte Díaz</span><span>$ 61.750</span></div>
          <div className="wrong"><span>Insumos Norte</span><span className={`t-input ${sheetSeen ? 'is-shaking' : ''}`}>$ 1<b>48</b>.500</span></div>
          <div><span>Imprenta Roca</span><span>$ 37.900</span></div>
          <p className="t-error-msg">Era $ 184.500</p>
        </div>
        <h3>Errores al cargar datos</h3>
        <p>Dos números invertidos en una planilla, y la contabilidad deja de cerrar.</p>
      </article>

      <article className="pain pain-lead">
        <div className={`chat t-stagger ${chatSeen ? 'is-shown' : ''}`} aria-hidden="true" ref={chat}>
          <time className="t-stagger-line">23:47</time>
          <p className="t-stagger-line" style={{ '--line': 1 }}>Hola! Tienen stock para mañana?</p>
          <time className="t-stagger-line" style={{ '--line': 4 }}>09:12</time>
          <p className="t-stagger-line" style={{ '--line': 5 }}>Ya compré en otro lado, gracias</p>
        </div>
        <h3>Leads que se enfrían</h3>
        <p>La consulta llegó con el negocio cerrado. Cuando alguien la vio, ya era tarde.</p>
      </article>

      <article className="pain pain-repeat">
        <div className="loop-words" aria-hidden="true">
          <div>{Array.from({ length: 8 }, (_, i) => <span key={i}>copiar, pegar, </span>)}</div>
        </div>
        <div className="pain-repeat-text">
          <h3>Horas en lo mismo de siempre</h3>
          <p>Tareas repetitivas que ocupan el tiempo de gente que podría estar haciendo algo mejor.</p>
        </div>
      </article>
    </section>
  )
}

function Step({ step, line }) {
  return (
    <li className={`step step-${step.kind} t-stagger-line`} style={{ '--line': line }}>
      <time>{step.time}</time>
      <h3>{step.title}</h3>
      {step.rows ? (
        <dl>{step.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      ) : <p>{step.body}</p>}
    </li>
  )
}

function Examples() {
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState({ index: 0, turn: 0 })
  const [track, seen] = useSeen()
  const timer = useRef(0)

  // Sale el flujo anterior y recién entonces entra el nuevo
  function pick(index) {
    if (index === active) return
    setActive(index)
    track.current.classList.remove('is-shown')
    track.current.classList.add('is-hiding')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setShown((now) => ({ index, turn: now.turn + 1 })), duration(track.current, '--stagger-exit'))
  }

  useLayoutEffect(() => {
    if (!seen) return
    const { classList } = track.current
    classList.remove('is-shown', 'is-hiding')
    void track.current.offsetHeight
    classList.add('is-shown')
  }, [shown, seen, track])

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <section className="examples" id="ejemplos">
      <div className="examples-head">
        <h2>Mirá cómo fluye</h2>
        <SlidingTabs
          className="tabs" label="Elegí un ejemplo" options={FLOWS.map((f) => f.tab)}
          value={active} onChange={pick}
        />
      </div>

      <div className="track t-stagger" aria-live="polite" ref={track}>
        <svg key={`linea-${shown.turn}`} viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d="M-150 45C-50 -10 50 -10 150 45S350 100 450 45S650 -10 750 45S950 100 1050 45S1250 -10 1350 45" />
        </svg>
        <ol key={`pasos-${shown.turn}`}>
          {FLOWS[shown.index].steps.map((s, i) => <Step key={s.title} step={s} line={i} />)}
        </ol>
      </div>
      <p className="fine">Ejemplos ilustrativos. Cada flujo se arma según cómo trabaja tu empresa.</p>
    </section>
  )
}

function Services() {
  return (
    <section className="services" id="servicios">
      <h2>Qué automatizamos</h2>
      <ul>
        {SERVICES.map(([name, detail]) => (
          <li key={name}><h3>{name}</h3><p>{detail}</p></li>
        ))}
      </ul>
    </section>
  )
}

function Process() {
  return (
    <section className="process" id="proceso">
      <h2>Cómo trabajamos</h2>
      <Ribbon className="process-ribbon" shape="process" ground="#ffffff" light="#7fb0fa" shade="#4a83e0" />
      <ol>
        {PROCESS.map(([name, detail]) => <li key={name}><h3>{name}</h3><p>{detail}</p></li>)}
      </ol>
    </section>
  )
}

function Contact() {
  const [picked, setPicked] = useState([TOPICS[0]])
  const toggle = (t) => setPicked((now) => (now.includes(t) ? now.filter((x) => x !== t) : [...now, t]))
  const list = picked.length > 1
    ? `${picked.slice(0, -1).join(', ')} y ${picked.at(-1)}`
    : picked[0]
  const message = list
    ? `Hola Flow Line, quiero desatar esto en mi empresa: ${list}. ¿Lo charlamos?`
    : 'Hola Flow Line, quiero automatizar procesos en mi empresa. ¿Lo charlamos?'

  return (
    <section className="contact" id="contacto">
      <Ribbon
        className="contact-ribbon" shape="loop" text="hablemos  →  hablemos  →  "
        ground="#121a24" light="#84b2fa" shade="#4f86e2"
      />
      <div className="contact-grid">
        <div>
          <h2>¿Qué nudo querés desatar?</h2>
          <div className="topics" role="group" aria-label="Elegí uno o más temas">
            {TOPICS.map((t) => (
              <button key={t} className="t-press" type="button" aria-pressed={picked.includes(t)} onClick={() => toggle(t)}>{t}</button>
            ))}
          </div>
        </div>
        <div className="composer">
          <p className="bubble" aria-live="polite"><SwapText text={message} /></p>
          <a className="button big light t-press" href={whatsapp(message)} {...external}>Enviar por WhatsApp</a>
          <ul className="ways">
            <li><a href={`tel:+${PHONE}`}>{PHONE_LABEL}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <footer>
        <Logo />
        <p>© 2026 Flow Line. Hecho en Argentina.</p>
        <a href={INSTAGRAM} {...external}>Instagram</a>
        <a href={whatsapp()} {...external}>WhatsApp</a>
      </footer>
    </section>
  )
}

export default function App() {
  const main = useRef(null)
  const [floating, setFloating] = useState(false)

  // El botón flotante aparece entre el inicio y el contacto
  useEffect(() => {
    const seen = new Set()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
      setFloating(seen.size === 0)
    })
    main.current.querySelectorAll('.hero, .contact').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <main ref={main}>
      <Hero />
      <Pains />
      <Examples />
      <Services />
      <Process />
      <Contact />
      <div className={`floating t-toast ${floating ? 'is-open' : ''}`} inert={!floating}>
        <a className="button t-press" href="#contacto">Hablemos</a>
      </div>
    </main>
  )
}
