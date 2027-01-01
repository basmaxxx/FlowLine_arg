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
const WEEK = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']
const SECTIONS = [['ejemplos', 'Ejemplos'], ['servicios', 'Servicios'], ['proceso', 'Cómo trabajamos']]
const external = { target: '_blank', rel: 'noreferrer' }

function Header() {
  const [menu, setMenu] = useState('closed')
  const header = useRef(null)
  const trigger = useRef(null)
  const open = menu === 'open'
  const close = () => setMenu((now) => (now === 'open' ? 'closing' : now))

  // Termina de achicarse antes de volver al estado de reposo
  useEffect(() => {
    if (menu !== 'closing') return
    const id = setTimeout(() => setMenu('closed'), duration(header.current, '--dropdown-close-dur'))
    return () => clearTimeout(id)
  }, [menu])

  // Se cierra con Escape o al tocar afuera
  useEffect(() => {
    if (!open) return
    const key = (e) => {
      if (e.key !== 'Escape') return
      close()
      trigger.current.focus()
    }
    const press = (e) => { if (!header.current.contains(e.target)) close() }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', press)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', press)
    }
  }, [open])

  const links = SECTIONS.map(([id, name]) => <a key={id} href={`#${id}`} onClick={close}>{name}</a>)

  return (
    <header className="nav" ref={header}>
      <a href="#inicio" className="nav-logo" onClick={close}><Logo /></a>
      <nav className="nav-links" aria-label="Secciones">{links}</nav>
      <div className="nav-actions">
        <a className="button t-press" href="#contacto" onClick={close}>Hablemos</a>
        <button
          className="menu-button t-press" type="button" aria-label="Menú" aria-expanded={open}
          aria-controls="menu" onClick={() => setMenu(open ? 'closing' : 'open')} ref={trigger}
        >
          <span className="t-icon-swap" data-state={open ? 'b' : 'a'} aria-hidden="true">
            <svg className="t-icon" data-icon="a" viewBox="0 0 24 24"><path d="M4 8H20M4 16H20" /></svg>
            <svg className="t-icon" data-icon="b" viewBox="0 0 24 24"><path d="M6 6L18 18M18 6L6 18" /></svg>
          </span>
        </button>
      </div>
      <nav
        className={`menu t-dropdown ${menu === 'closed' ? '' : `is-${menu}`}`} id="menu"
        data-origin="top-right" aria-label="Secciones" inert={!open}
      >
        {links}
      </nav>
    </header>
  )
}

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
      <div className="hero-text">
        <h1>Tu empresa, sin nudos.</h1>
        <p>
          Automatizamos la gestión comercial y administrativa. Lo que hoy se carga, se copia y se
          contesta a mano, pasa a fluir solo.
        </p>
        <div className="hero-actions">
          <a className="button big t-press" href={whatsapp('Hola Flow Line, quiero automatizar procesos en mi empresa.')} {...external}>
            Escribinos por WhatsApp
          </a>
          <a className="text-link t-learn" href="#ejemplos">
            Ver cómo funciona
            <span className="t-learn-chevron" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" />
                <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" />
              </svg>
            </span>
          </a>
        </div>
      </div>
      <div className="stage">
        <Ribbon
          className="stage-ribbon" tangled={tangled} text={RIBBON_TEXT}
          ground="#ffffff" light="#8db8fb" shade="#6aa0f4"
        />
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
        <div className={`sheet ${sheetSeen ? 'is-error' : ''}`} aria-hidden="true" ref={sheet}>
          <div><span>Papelera Sur</span><span>$ 92.300</span></div>
          <div><span>Transporte Díaz</span><span>$ 61.750</span></div>
          <div className="wrong"><span>Insumos Norte</span><span className="cell">$ 1<b>48</b>.500</span></div>
          <div><span>Imprenta Roca</span><span>$ 37.900</span></div>
          <p>Era $ 184.500</p>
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
        <div className="week" aria-hidden="true">
          {WEEK.map((day) => <div key={day}><span>{day}</span><span>Pasar pedidos a la planilla</span></div>)}
        </div>
        <h3>Horas en lo mismo de siempre</h3>
        <p>Tareas repetitivas que ocupan el tiempo de gente que podría estar haciendo algo mejor.</p>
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
    ? `Hola Flow Line, quiero resolver esto en mi empresa: ${list}. ¿Lo charlamos?`
    : 'Hola Flow Line, quiero automatizar procesos en mi empresa. ¿Lo charlamos?'

  return (
    <section className="contact" id="contacto">
      <div className="contact-grid">
        <div>
          <h2>¿Qué querés resolver?</h2>
          <div className="topics" role="group" aria-label="Elegí uno o más temas">
            {TOPICS.map((t) => (
              <button key={t} className="t-press" type="button" aria-pressed={picked.includes(t)} onClick={() => toggle(t)}>{t}</button>
            ))}
          </div>
        </div>
        <div className="composer">
          <p className="bubble" aria-live="polite"><SwapText text={message} /></p>
          <a className="button big light t-press" href={whatsapp(message)} {...external}>Enviar por WhatsApp</a>
          <p className="notice">
            Usamos tus datos para responderte y ofrecerte nuestros servicios. <a href="/privacidad/">Política de privacidad</a>
          </p>
          <ul className="ways">
            <li><a href={`tel:+${PHONE}`}>{PHONE_LABEL}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <footer>
        <Logo />
        <p>© 2026 Flow Line. Hecho en Argentina.</p>
        <a href="/privacidad/">Privacidad</a>
        <a href={INSTAGRAM} {...external}>Instagram</a>
        <a href={whatsapp()} {...external}>WhatsApp</a>
      </footer>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Pains />
        <Examples />
        <Services />
        <Process />
        <Contact />
      </main>
    </>
  )
}
