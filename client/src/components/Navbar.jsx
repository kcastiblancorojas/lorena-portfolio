import { useEffect, useState } from 'react'
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'
import logo from '../logo/logo-small.png'

// Pills on the left of the signature
const leftLinks = [
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/education', label: 'Education' },
  { to: '/services', label: 'Services' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, isAdmin, signout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const close = () => setOpen(false)

  // On Home the bar floats inside the olive hero card.
  // overHero: still inside the hero card (transparent bar)
  // showName: the big "Lorena" has faded, so the small signature appears
  const [overHero, setOverHero] = useState(isHome)
  const [showName, setShowName] = useState(!isHome)

  useEffect(() => {
    if (!isHome) {
      setOverHero(false)
      setShowName(true)
      return
    }
    function onScroll() {
      const stage = document.querySelector('.stage')
      const y = window.scrollY
      const stageEnd = stage ? stage.offsetHeight - window.innerHeight : 0
      setOverHero(y < stageEnd - 20)
      setShowName(y > window.innerHeight * 0.45)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [isHome])

  async function handleSignout() {
    close()
    await signout()
    navigate('/')
  }

  return (
    <header className={`navbar ${isHome ? 'navbar-home' : ''} ${overHero ? 'over-hero' : ''}`}>
      <div className="nav-shell">
        {/* Left pills */}
        <nav className={`nav-side nav-left ${open ? 'open' : ''}`} aria-label="Pages">
          {leftLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className="pill" onClick={close}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Center: custom logo + signature, links back to Home */}
        <Link to="/" className={`brand ${showName ? '' : 'brand-hidden'}`} onClick={close} aria-label="Lorena — Home">
          <span className="logo">
            <img src={logo} alt="" width="40" height="40" />
          </span>
          <span className="signature">Lorena</span>
        </Link>

        {/* Right pills */}
        <nav className={`nav-side nav-right ${open ? 'open' : ''}`} aria-label="Account">
          <NavLink to="/contact" className="pill" onClick={close}>Contact</NavLink>

          {isAdmin && (
            <NavLink to="/messages" className="pill" onClick={close}>Messages</NavLink>
          )}

          {user ? (
            <>
              <span className="nav-user">
                Hi, {user.name}
                {isAdmin && <span className="badge">admin</span>}
              </span>
              <button className="pill pill-dark" onClick={handleSignout}>Sign Out</button>
            </>
          ) : (
            <>
              <NavLink to="/signin" className="pill pill-pink" onClick={close}>Sign In</NavLink>
              <NavLink to="/signup" className="pill pill-dark" onClick={close}>Sign Up</NavLink>
            </>
          )}
        </nav>

        {/* Phone menu button */}
        <button
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}
