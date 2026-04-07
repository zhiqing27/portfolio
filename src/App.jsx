import { useState, useEffect } from 'react'
import './App.css'

/* ─── DATA ─────────────────────────────────────────────── */

const SKILLS = [
  { cat: 'Frontend',       items: ['React', 'Vue.js', 'Next.js', 'JavaScript', 'HTML', 'CSS'] },
  { cat: 'Backend',        items: ['Node.js', 'NestJS', 'AdonisJS', 'GraphQL', 'REST APIs'] },
  { cat: 'Mobile',         items: ['Flutter', 'React Native'] },
  { cat: 'Databases',      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'MSSQL'] },
  { cat: 'Cloud & DevOps', items: ['AWS EC2', 'AWS SNS', 'Linux', 'Git', 'Crontab'] },
  { cat: 'Integrations',   items: ['Stripe', 'Airwallex', 'FedEx', 'Google APIs'] },
]

const EXPERIENCES = [
  {
    role: 'Senior Mobile Developer',
    company: 'Zchwantech', location: 'Kuala Lumpur',
    period: 'Sep 2025 – Present', current: true,
    points: [
      'Led Flutter-based HR mobile app for attendance, clock-in/out, and leave management.',
      'Collaborated with UI/UX designers to refine usability and ensure technical feasibility.',
      'Built reusable Flutter components for consistent UI and maintainable code.',
      'Integrated APIs for real-time HR operations including GPS-based location tracking.',
    ],
  },
  {
    role: 'Backend Engineer',
    company: 'Jarvix HK', location: 'Kuala Lumpur',
    period: 'Mar 2025 – Sep 2025', current: false,
    points: [
      'Designed and maintained backend for a BNPL system focused on high availability.',
      'Built Node.js APIs for payment scheduling and transaction management.',
      'Integrated Airwallex as a payment service for seamless wallet operations.',
      'Collaborated with mobile, Ops, and product teams cross-functionally.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Intrack Market Service Sdn Bhd', location: 'Selangor',
    period: 'Nov 2022 – Feb 2025', current: false,
    points: [
      'Built full-stack apps using Node.js, ReactJS, React Native, PostgreSQL, GraphQL.',
      'Managed and optimized web scraping workflows for real-time price intelligence.',
      'Enhanced a mobile price-check app and its supporting web platform.',
      'Developed a Mystery Shopper system and a project management portal.',
    ],
  },
  {
    role: 'Web Application Developer',
    company: 'Salutica Allied Sdn Bhd', location: 'Ipoh',
    period: 'May 2020 – Nov 2022', current: false,
    points: [
      'Built web apps using AWS, Linux, Node.js, React, Vue.js, and AdonisJS.',
      'Integrated third-party APIs: FedEx, DHL, Google Maps, Stripe.',
      'Utilized AWS EC2, SNS and designed databases in MongoDB, MySQL, MSSQL.',
      'Hands-on with ReactJS, VueJS, ASP.NET, Flutter, and bash scripting.',
    ],
  },
  {
    role: 'Intern',
    company: 'Wtech Marketing Sdn Bhd', location: 'Ipoh',
    period: 'Sep 2019 – Mar 2020', current: false,
    points: [
      'Built full-stack web apps for order processing and admin dashboards.',
      'Worked with Node.js, MongoDB, PHP, JavaScript, jQuery, HTML, CSS.',
    ],
  },
]

/* ─── HELPERS ───────────────────────────────────────────── */

const wrap = { width: '100%', maxWidth: 960, margin: '0 auto', padding: '0 20px' }

function SectionHeading({ label, title }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 48 }}>
      <span className="section-label">{label}</span>
      <h2 className="section-title">{title}</h2>
      <div className="divider" />
    </div>
  )
}

/* ─── NAVBAR ────────────────────────────────────────────── */

const NAV = ['About', 'Skills', 'Experience', 'Education', 'Contact']

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
    background: scrolled ? 'rgba(5,5,8,0.92)' : 'transparent',
    backdropFilter: scrolled ? 'blur(14px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
    transition: 'all 0.3s',
  }

  return (
    <header style={navStyle}>
      <div style={{ ...wrap, display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <a href="#" style={{ fontWeight: 800, fontSize: 20, color: '#a78bfa', textDecoration: 'none' }}>
          ZQ<span style={{ color: '#6d28d9' }}>.</span>
        </a>

        <nav className="nav-desktop">
          {NAV.map(n => (
            <a key={n} href={`#${n.toLowerCase()}`}
              style={{ color: '#94a3b8', fontSize: 14, fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#a78bfa'}
              onMouseLeave={e => e.target.style.color = '#94a3b8'}>
              {n}
            </a>
          ))}
        </nav>

        <button className="nav-burger" onClick={() => setOpen(v => !v)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, color: '#94a3b8' }}>
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div style={{ background: 'rgba(5,5,8,0.98)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={wrap}>
            {NAV.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}
                style={{ display: 'block', color: '#94a3b8', fontSize: 15, fontWeight: 500, textDecoration: 'none', padding: '13px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
                {n}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

/* ─── HERO ──────────────────────────────────────────────── */

function Hero() {
  return (
    <section style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', paddingTop: 80, paddingBottom: 60, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)', width: '80%', maxWidth: 600, height: 400, background: 'radial-gradient(ellipse, rgba(109,40,217,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ ...wrap, textAlign: 'center' }}>
        {/* Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(109,40,217,0.12)', border: '1px solid rgba(109,40,217,0.25)', borderRadius: 999, padding: '6px 16px', marginBottom: 28 }}>
          <span style={{ width: 7, height: 7, background: '#4ade80', borderRadius: '50%', display: 'inline-block', animation: 'blink 2s infinite' }} />
          <span style={{ fontSize: 13, color: '#a78bfa', fontWeight: 500 }}>Open to new opportunities</span>
        </div>

        <h1 style={{ fontSize: 'clamp(36px, 9vw, 72px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 16, letterSpacing: '-1px' }}>
          <span className="clip-text">Cheah Zhi Qing</span>
        </h1>

        <p style={{ fontSize: 'clamp(15px, 3vw, 20px)', color: '#94a3b8', marginBottom: 12 }}>
          Full Stack Developer
        </p>

        <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.8, maxWidth: 440, margin: '0 auto 36px' }}>
          5+ years building scalable web & mobile apps — React, Node.js, Flutter, and more.
        </p>

        <div className="hero-btns">
          <a href="#contact" className="btn-primary">Get in touch</a>
          <a href="#experience" className="btn-outline">View experience</a>
        </div>

        <div className="hero-stats">
          {[['5+', 'Years exp.'], ['10+', 'Technologies'], ['4', 'Companies']].map(([n, l]) => (
            <div key={l} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#a78bfa', lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: 12, color: '#475569', marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </section>
  )
}

/* ─── ABOUT ─────────────────────────────────────────────── */

function About() {
  return (
    <section id="about" style={{ padding: '80px 0' }}>
      <div style={wrap}>
        <SectionHeading label="About Me" title="Who I Am" />

        <div className="two-col-grid">
          <div className="card" style={{ padding: 28, textAlign: 'center' }}>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: 15 }}>
              Full Stack Developer with a proven track record of building scalable, high-performance
              web and mobile applications. Skilled in React, Node.js, NestJS, GraphQL, Flutter, and more.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: 15, marginTop: 16 }}>
              Experienced integrating third-party services like Stripe and Airwallex. Collaborative,
              results-oriented, and driven to build impactful, user-centered software.
            </p>
          </div>

          <div className="mini-grid">
            {[
              { emoji: '🌐', t: 'Frontend',  s: 'React · Vue · Next.js' },
              { emoji: '⚙️', t: 'Backend',   s: 'Node.js · NestJS' },
              { emoji: '📱', t: 'Mobile',    s: 'Flutter · React Native' },
              { emoji: '☁️', t: 'Cloud',     s: 'AWS · Linux' },
            ].map(({ emoji, t, s }) => (
              <div key={t} className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 8 }}>
                <span style={{ fontSize: 26 }}>{emoji}</span>
                <span style={{ color: '#e2e8f0', fontWeight: 600, fontSize: 14 }}>{t}</span>
                <span style={{ color: '#475569', fontSize: 12 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── SKILLS ────────────────────────────────────────────── */

function Skills() {
  return (
    <section id="skills" style={{ padding: '80px 0', background: 'rgba(255,255,255,0.015)' }}>
      <div style={wrap}>
        <SectionHeading label="Tech Stack" title="Skills & Technologies" />

        <div className="three-col-grid">
          {SKILLS.map(({ cat, items }) => (
            <div key={cat} className="card" style={{ padding: 24, textAlign: 'center' }}>
              <h3 style={{ color: '#e2e8f0', fontWeight: 600, fontSize: 14, marginBottom: 16 }}>{cat}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
                {items.map(item => <span key={item} className="pill">{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── EXPERIENCE ────────────────────────────────────────── */

function Experience() {
  return (
    <section id="experience" style={{ padding: '80px 0' }}>
      <div style={wrap}>
        <SectionHeading label="Career" title="Work Experience" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {EXPERIENCES.map((exp, i) => (
            <div key={i} style={{ display: 'flex', gap: 16 }}>
              {/* Timeline */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, width: 20 }}>
                <div className={`timeline-dot ${exp.current ? 'active' : ''}`} />
                {i < EXPERIENCES.length - 1 && <div className="timeline-line" style={{ minHeight: 32 }} />}
              </div>

              {/* Card */}
              <div className="card" style={{ flex: 1, padding: '20px 22px', marginBottom: 16, textAlign: 'center' }}>
                <div style={{ marginBottom: 10 }}>
                  <h3 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{exp.role}</h3>
                  <p style={{ color: '#7c3aed', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>{exp.company} · {exp.location}</p>
                  <span style={{
                    display: 'inline-block', fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 999,
                    background: exp.current ? 'rgba(74,222,128,0.1)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${exp.current ? 'rgba(74,222,128,0.3)' : 'rgba(255,255,255,0.08)'}`,
                    color: exp.current ? '#4ade80' : '#475569',
                  }}>
                    {exp.period}
                  </span>
                </div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 6, textAlign: 'left' }}>
                  {exp.points.map((pt, j) => (
                    <li key={j} style={{ display: 'flex', gap: 10, color: '#64748b', fontSize: 13, lineHeight: 1.6 }}>
                      <span style={{ color: '#6d28d9', marginTop: 2, flexShrink: 0 }}>▸</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── EDUCATION ─────────────────────────────────────────── */

function Education() {
  return (
    <section id="education" style={{ padding: '80px 0', background: 'rgba(255,255,255,0.015)' }}>
      <div style={wrap}>
        <SectionHeading label="Education & Certs" title="Academic Background" />

        <div className="cert-grid">
          {/* Degree */}
          <div className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14 }}>
            <div style={{ width: 54, height: 54, background: 'rgba(109,40,217,0.15)', border: '1px solid rgba(109,40,217,0.25)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>
              🎓
            </div>
            <div>
              <h3 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Bachelor of Computer Science</h3>
              <p style={{ color: '#7c3aed', fontSize: 13, marginBottom: 4 }}>Software Development</p>
              <p style={{ color: '#475569', fontSize: 13, marginBottom: 14 }}>UTeM, Melaka · 2016 – 2020</p>
              <span className="pill" style={{ background: 'rgba(74,222,128,0.1)', borderColor: 'rgba(74,222,128,0.3)', color: '#4ade80' }}>CGPA 3.73</span>
            </div>
          </div>

          {/* Certs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { icon: '☁️', name: 'AWS Certified Cloud Practitioner', id: 'V6TPGGLBNMR113GC', url: 'https://www.credly.com/badges/fa2f773a-b4de-463e-8a3e-0739f785b00e/linked_in_profile' },
              { icon: '💻', name: 'Full Stack Web Developer Course',   id: '360DTMGMY2148', url: null },
            ].map(cert => (
              <div key={cert.name} className="card" style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left' }}>
                <span style={{ fontSize: 24, flexShrink: 0 }}>{cert.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ color: '#e2e8f0', fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{cert.name}</p>
                  <p style={{ color: '#475569', fontSize: 11 }}>{cert.id}</p>
                </div>
                {cert.url && (
                  <a href={cert.url} target="_blank" rel="noopener noreferrer" style={{ color: '#7c3aed', flexShrink: 0 }}>
                    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── CONTACT ───────────────────────────────────────────── */

function Contact() {
  return (
    <section id="contact" style={{ padding: '80px 0' }}>
      <div style={{ ...wrap, textAlign: 'center' }}>
        <SectionHeading label="Contact" title="Let's Work Together" />

        <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.8, maxWidth: 400, margin: '0 auto 36px' }}>
          Open to new roles, freelance projects, or just a chat about tech.
        </p>

        <div className="contact-btns">
          <a href="mailto:zhiqing96.zq@gmail.com" className="btn-primary">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            zhiqing96.zq@gmail.com
          </a>
          <a href="tel:+60189883885" className="btn-outline">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            018-9883885
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─── FOOTER ────────────────────────────────────────────── */

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '28px 0', textAlign: 'center' }}>
      <div style={wrap}>
        <span style={{ color: '#a78bfa', fontWeight: 800, fontSize: 18 }}>ZQ<span style={{ color: '#6d28d9' }}>.</span></span>
        <p style={{ color: '#334155', fontSize: 13, marginTop: 6 }}>© {new Date().getFullYear()} Cheah Zhi Qing</p>
      </div>
    </footer>
  )
}

/* ─── APP ───────────────────────────────────────────────── */

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
