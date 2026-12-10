import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import * as api from '../api.js'
import { projectImage, folderColors } from '../projectImages.js'

// Shown on the laptop only if the projects can't be loaded from the database
const sampleProjects = [
  { _id: 's1', title: 'Fridge Rescue', description: 'Full-stack app that helps people use food before it expires.' },
  { _id: 's2', title: 'Servi Repuestos Macos', description: 'Online truck-parts catalog for a family business.' },
  { _id: 's3', title: 'Crepes & Waffles', description: 'Restaurant website with member sign-up.' },
  { _id: 's4', title: 'Columbus Bakery Cafe', description: 'Responsive bakery café website.' },
  { _id: 's5', title: 'Computer Source Database', description: 'Inventory database in Oracle SQL.' },
]

// Keeps a number between 0 and 1
const clamp01 = (n) => Math.max(0, Math.min(1, n))
// How far `p` has travelled between a and b (0 → 1)
const seg = (p, a, b) => clamp01((p - a) / (b - a))
// Smooth "ease out" curve so the laptop slows down as it arrives
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

export default function Home() {
  // The contact form redirects here with this flag after a message is sent
  const location = useLocation()
  const messageSent = location.state?.messageSent

  const stageRef = useRef(null)
  const [projects, setProjects] = useState(sampleProjects)
  const [current, setCurrent] = useState(0) // which project the laptop shows
  const [laptopActive, setLaptopActive] = useState(false) // laptop visible → its card is clickable

  // Load the real projects from MongoDB for the laptop screen
  useEffect(() => {
    api
      .list('projects')
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProjects(data)
      })
      .catch(() => {}) // keep the sample projects if the API is not reachable
  }, [])

  // Scroll animation. Instead of re-rendering React on every scroll event,
  // we write CSS variables straight onto the stage element (much faster).
  // React state only changes when the project on the screen changes.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    let frame = 0

    function update() {
      frame = 0
      const rect = stage.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      const p = scrollable > 0 ? clamp01(-rect.top / scrollable) : 0

      stage.style.setProperty('--hero-o', (1 - seg(p, 0.02, 0.14)).toFixed(3))
      stage.style.setProperty('--hero-s', (1 + seg(p, 0, 0.14) * 0.08).toFixed(3))
      stage.style.setProperty('--lap-o', seg(p, 0.06, 0.16).toFixed(3))
      stage.style.setProperty('--lap-grow', easeOut(seg(p, 0.08, 0.3)).toFixed(3))
      stage.style.setProperty('--screen-o', seg(p, 0.24, 0.32).toFixed(3))

      const count = projects.length
      const index = Math.min(count - 1, Math.floor(seg(p, 0.3, 1) * count))
      setCurrent(index)
      setLaptopActive(p > 0.2)
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [projects.length])

  const shown = projects[current] || projects[0]
  const number = String(current + 1).padStart(2, '0')
  const total = String(projects.length).padStart(2, '0')

  return (
    <div className="home">
      {messageSent && (
        <p className="notice toast" role="status">
          Thanks for reaching out! Your letter was sent and I'll get back to you soon.
        </p>
      )}

      {/* ---------- SCROLL STAGE: hero → laptop flipping through projects ---------- */}
      <section className="stage" ref={stageRef}>
        <div className="stage-sticky">
          <div className="stage-card">
            {/* HERO layer */}
            <div className="hero-layer">
              <p className="hero-kicker">WELCOME TO THE WORLD OF</p>
              <h1 className="hero-name">Lorena</h1>

              {/* pink folder behind my photo */}
              <div className="hero-folder" aria-hidden="true">
                <div className="folder-tab" />
                <div className="folder-body" />
              </div>
              {/* cut-out photo (transparent background) standing in front of the folder.
                  It lives in /public and is preloaded in index.html so it starts downloading right away */}
              <img
                className="hero-photo"
                src="/hero-900.webp"
                srcSet="/hero-480.webp 480w, /hero-900.webp 900w"
                sizes="(max-width: 900px) 420px, 44vw"
                alt="Lorena smiling"
                width="900"
                height="870"
                fetchPriority="high"
              />
              <p className="hero-note" aria-hidden="true">← that's me, hi!</p>

              {/* swinging developer ID card on a lanyard */}
              <div className="lanyard">
                <div className="lanyard-strap" aria-hidden="true" />
                <div className="lanyard-clip" aria-hidden="true" />
                <div className="id-card">
                  <p className="id-title">DEVELOPER<br />ID CARD</p>
                  <dl className="id-grid">
                    <div className="id-wide"><dt>NAME</dt><dd>Karen Lorena Castiblanco Rojas</dd></div>
                    <div className="id-wide"><dt>PROGRAM</dt><dd>Software Engineering in AI</dd></div>
                    <div><dt>COLLEGE</dt><dd>Centennial College</dd></div>
                    <div><dt>FROM</dt><dd>Colombia</dd></div>
                  </dl>
                  <span className="stamp" aria-hidden="true">MADE<br />WITH ♥<br />IN TORONTO</span>
                </div>
              </div>

              <p className="scroll-cue" aria-hidden="true">SCROLL INTO THE ARCHIVE ↓</p>
            </div>

            {/* LAPTOP layer */}
            <div className={`laptop-layer ${laptopActive ? 'active' : ''}`}>
              <div className="laptop">
                <div className="laptop-lid">
                  <div className="laptop-screen">
                    {projects.map((p, i) => {
                      const src = projectImage(p)
                      return (
                        <div
                          key={p._id}
                          className={`screen-slide ${i === current ? 'visible' : ''}`}
                          style={{ background: folderColors[i % folderColors.length] }}
                          aria-hidden={i !== current}
                        >
                          {src ? (
                            <img src={src} alt={`Screenshot of ${p.title}`} loading="lazy" />
                          ) : (
                            <span className="screen-placeholder">{p.title}</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
                <div className="laptop-base" aria-hidden="true" />

                {/* taped index card describing the project on screen */}
                <div className="index-card">
                  <span className="tape" aria-hidden="true" />
                  <p className="index-file">FILE {number} / project_{number}</p>
                  <h2 className="index-title">{shown.title}</h2>
                  <Link to="/projects" className="index-link" tabIndex={laptopActive ? 0 : -1}>
                    open the file →
                  </Link>
                </div>
              </div>

              <div className="laptop-side">
                <p className="side-slug">// {shown.title.toLowerCase()}</p>
                {shown.description && <p className="side-desc">{shown.description}</p>}
                <p className="side-count">{number} / {total}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- WELCOME + MISSION ---------- */}
      <section className="welcome page">
        <div className="welcome-head">
          <p className="file-label">FILE 00 /</p>
          <h2 className="script-title">Welcome</h2>
        </div>
        <div className="lined-paper">
          <p>
            Hi, I'm Lorena! I'm a Colombian Software Engineering in AI student at
            Centennial College, building things in Toronto. This little archive
            holds my favourite work so far: websites for real businesses,
            full-stack apps and databases. Open a folder and make yourself at home.
          </p>
          <h3 className="mission-title">My mission</h3>
          <p>
            To make technology feel warm, simple and easy to use. I start by
            listening to the people who will use what I build, I sweat the little
            details, and I leave every project knowing a bit more than when I
            started.
          </p>
          <div className="hero-actions">
            <Link to="/about" className="btn">About me</Link>
            <Link to="/projects" className="btn btn-outline">View projects</Link>
            <Link to="/contact" className="btn btn-outline">Contact me</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
