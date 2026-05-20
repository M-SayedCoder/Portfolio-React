import { useEffect, useState } from 'react'
import { navLinks } from '../data'

export default function Navbar({ lang, setLang, theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    // close mobile menu
    const collapse = document.getElementById('navbarNav')
    if (collapse?.classList.contains('show')) {
      collapse.classList.remove('show')
    }
  }

  return (
    <nav className={`navbar navbar-expand-lg fixed-top${scrolled ? ' scrolled' : ''}`} id="navbar-example">
      <div className="container">
        <a className="navbar-brand" href="#" onClick={e => handleNavClick(e, '#home')}>
          <span className="logo">MS</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="toggler-icon"><i className="fas fa-bars"></i></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {navLinks.map(link => (
              <li key={link.href} className="nav-item">
                <a className="nav-link" href={link.href} onClick={e => handleNavClick(e, link.href)}>
                  {lang === 'en' ? link.en : link.ar}
                </a>
              </li>
            ))}
          </ul>
          <div className="navbar-controls">
            <button
              className="ctrl-btn lang-btn"
              onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')}
              title="Switch Language"
            >
              <span className={`lang-en${lang === 'en' ? ' active' : ''}`}>EN</span>
              <span className={`lang-ar${lang === 'ar' ? ' active' : ''}`}>ع</span>
            </button>
            <button
              className="ctrl-btn theme-btn"
              onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
              title="Toggle Theme"
            >
              <i className={`fas ${theme === 'dark' ? 'fa-moon' : 'fa-sun'}`}></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
