import { useEffect, useRef } from 'react'
import { typingPhrases } from '../data'
import heroPhoto from '../assets/images/photo_2025-04-21_23-45-50.jpg'
import cvFile from '../assets/images/CV.pdf'

export default function Hero({ lang }) {
  const typingRef = useRef(null)
  const canvasRef = useRef(null)

  // Typing effect
  useEffect(() => {
    let phraseIndex = 0, charIndex = 0, isDeleting = false
    let timer

    function typeEffect() {
      const el = typingRef.current
      if (!el) return
      const current = typingPhrases[phraseIndex]
      if (isDeleting) {
        el.textContent = current.substring(0, charIndex - 1)
        charIndex--
      } else {
        el.textContent = current.substring(0, charIndex + 1)
        charIndex++
      }
      if (!isDeleting && charIndex === current.length) {
        isDeleting = true
        timer = setTimeout(typeEffect, 2000)
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false
        phraseIndex = (phraseIndex + 1) % typingPhrases.length
        timer = setTimeout(typeEffect, 500)
      } else {
        timer = setTimeout(typeEffect, isDeleting ? 45 : 90)
      }
    }
    timer = setTimeout(typeEffect, 500)
    return () => clearTimeout(timer)
  }, [])

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    const particles = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.2,
      })
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(99,102,241,${p.alpha})`
        ctx.fill()
        p.x += p.dx
        p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const scrollToProjects = e => {
    e.preventDefault()
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="hero-grid"></div>
        <canvas id="particleCanvas" ref={canvasRef}></canvas>
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6 hero-content">
            <span className="greeting">
              {lang === 'en' ? "Hi, I'm Mohamed Sayed" : 'مرحباً، أنا محمد سيد'}
            </span>
            <h1 className="hero-title">
              {lang === 'en' ? 'Full Stack Developer' : 'مطور ويب متكامل'}
            </h1>
            <p className="hero-text">
              <span className="typing-text" ref={typingRef}></span>
              <span className="cursor">|</span>
            </p>
            <p className="usp-text">
              {lang === 'en'
                ? 'I help businesses build secure and scalable backend systems using Django and REST APIs to transform complex ideas into powerful web solutions.'
                : 'أساعد الشركات على بناء أنظمة خلفية آمنة وقابلة للتوسع باستخدام Django وREST APIs لتحويل الأفكار المعقدة إلى حلول ويب قوية.'}
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary btn-glow" onClick={scrollToProjects}>
                {lang === 'en' ? 'View Projects' : 'عرض المشاريع'}
              </a>
              <a href={cvFile} className="btn btn-outline" download>
                <i className="fas fa-download"></i>{' '}
                {lang === 'en' ? 'Download CV' : 'تحميل السيرة الذاتية'}
              </a>
            </div>
          </div>
          <div className="col-lg-6 hero-image-container">
            <div className="hero-image-wrapper">
              <div className="hero-image-ring"></div>
              <div className="hero-image-bg"></div>
              <img src={heroPhoto} alt="Mohamed Sayed" className="hero-image" />
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span>{lang === 'en' ? 'Scroll' : 'تمرير'}</span>
        <i className="fas fa-chevron-down"></i>
      </div>
    </section>
  )
}
