import { useEffect, useState } from 'react'

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Education', 'education'],
  ['Contact', 'contact'],
]

const skillGroups = [
  { title: 'Programming', icon: '</>', items: ['Python', 'JavaScript'] },
  { title: 'Frontend', icon: 'UI', items: ['HTML5', 'CSS3', 'React'] },
  { title: 'Backend', icon: 'API', items: ['Django', 'Django REST Framework'] },
  { title: 'Database', icon: 'DB', items: ['SQL', 'PostgreSQL'] },
]

const projects = [
  {
    title: 'Employee Management',
    category: 'Web Application',
    description: 'An employee management web application with CRUD-based workflows for managing employee records.',
    tech: ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    variant: 'employee',
  },
  {
    title: 'Inventory Management',
    category: 'Web Application',
    description: 'A database-driven inventory application for maintaining product and stock information.',
    tech: ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS'],
    variant: 'inventory',
  },
  {
    title: 'E-commerce Website',
    category: 'Full Stack Store',
    description: 'An e-commerce web application covering product browsing and core shopping workflows.',
    tech: ['Python', 'Django', 'JavaScript', 'HTML', 'CSS', 'PostgreSQL'],
    variant: 'commerce',
  },
]

const education = [
  { level: 'Bachelor', title: 'BA Political Science', place: 'Rayalaseema University', date: '2023 — 2026', detail: '70.80%' },
  { level: 'Intermediate', title: 'Vocational Sericulture', place: 'Intermediate Education', date: '2022', detail: '73.6%' },
  { level: 'Secondary', title: 'SSC', place: 'Secondary School Education', date: '2020', detail: '84.67%' },
]

function Icon({ name }) {
  const paths = {
    moon: 'M21 15.2A9 9 0 1 1 8.8 3a7 7 0 0 0 12.2 12.2Z',
    sun: 'M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42M7.06 18.36l-1.42 1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    arrow: 'M5 12h14m-6-6 6 6-6 6',
    pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    mail: 'M4 4h16v16H4V4Zm0 2 8 7 8-7',
    phone: 'M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.62a2 2 0 0 1-.45 2.11L9 10.63a16 16 0 0 0 6.37 6.37l1.18-1.18a2 2 0 0 1 2.11-.45c.84.29 1.72.5 2.62.62A2 2 0 0 1 22 16.92Z',
    download: 'M12 3v12m-5-5 5 5 5-5M5 21h14',
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [light, setLight] = useState(false)
  const [typed, setTyped] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [showTop, setShowTop] = useState(false)

  const roles = [
    'Python Full Stack Developer',
    'Building Modern Web Applications',
    'Turning Ideas Into Digital Solutions',
  ]

  useEffect(() => {
    const role = roles[roleIndex]
    let timeout
    if (typed.length < role.length) {
      timeout = setTimeout(() => setTyped(role.slice(0, typed.length + 1)), 55)
    } else {
      timeout = setTimeout(() => setTyped(''), 1600)
    }
    if (typed === '' && roleIndex !== 0) return
    if (typed === '' && roleIndex === 0) setTimeout(() => {}, 0)
    return () => clearTimeout(timeout)
  }, [typed, roleIndex])

  useEffect(() => {
    if (typed === '' && roles[roleIndex].length === 0) setRoleIndex((roleIndex + 1) % roles.length)
  }, [typed])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible'))
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('light', light)
  }, [light])

  const nextRole = () => setRoleIndex((current) => (current + 1) % roles.length)
  useEffect(() => {
    if (typed === roles[roleIndex]) {
      const timeout = setTimeout(() => {
        setTyped('')
        nextRole()
      }, 1800)
      return () => clearTimeout(timeout)
    }
  }, [typed, roleIndex])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(data.get('subject') || 'Portfolio inquiry')
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`)
    window.location.href = `mailto:fayaz.m2204@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <>
      <div className="ambient" aria-hidden="true"><span /><span /><span /></div>
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Primary navigation">
          <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">
            <span>MF</span>
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            <span /><span /><span />
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)}>{label}</button>
            ))}
          </div>
          <button className="theme-toggle" onClick={() => setLight(!light)} aria-label="Toggle color theme">
            <Icon name={light ? 'sun' : 'moon'} />
          </button>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy reveal">
            <div className="status"><span /> Available for opportunities</div>
            <p className="greeting">HELLO, I'M</p>
            <h1>Manachala <span>Fayaz</span></h1>
            <div className="typing" aria-live="polite">{typed}<b /></div>
            <p className="hero-description">
              I am an aspiring Python Full Stack Developer based in Hyderabad. I enjoy building web applications using Python, Django, React, and PostgreSQL. I am passionate about learning new technologies and developing real-world solutions.
            </p>
            <div className="hero-actions">
              <button className="btn primary" onClick={() => scrollTo('projects')}>Explore My Work <Icon name="arrow" /></button>
              <a className="btn secondary" href="/Manachala-Fayaz-Resume.pdf" download><Icon name="download" /> Download Resume</a>
            </div>
            <button className="text-link" onClick={() => scrollTo('contact')}>Let's build something great <Icon name="arrow" /></button>
          </div>

          <div className="portrait-wrap reveal" aria-label="Professional portrait">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="portrait-glow">
              <img
                className="portrait-image"
                src="/manachala-fayaz-profile.png"
                alt="Manachala Fayaz, Python Full Stack Developer"
              />
            </div>
            <div className="float-card float-python"><span>Py</span><small>Python</small></div>
            <div className="float-card float-django"><span>Dj</span><small>Django</small></div>
          </div>
        </section>

        <section className="section container" id="about">
          <SectionTitle eyebrow="01 / Introduction" title="About Me" />
          <div className="about-grid reveal">
            <div className="about-card about-card-with-photo">
              <img
                className="about-photo"
                src="/manachala-fayaz-profile.png"
                alt="Manachala Fayaz"
              />
              <div>
                <p>I am a motivated and detail-oriented fresher aspiring to build a career as a Python Full Stack Developer. I have knowledge of Python, Django, Django REST Framework, React, JavaScript, HTML, CSS, and PostgreSQL.</p>
                <p>I enjoy learning new technologies and developing practical web applications. My goal is to continuously improve my technical skills and contribute to real-world software projects.</p>
              </div>
            </div>
            <div className="about-details">
              <div><span>Location</span><strong>Hyderabad, Telangana</strong></div>
              <div><span>Education</span><strong>BA Political Science</strong></div>
              <div><span>Career Goal</span><strong>Python Full Stack Developer</strong></div>
              <div><span>Certification</span><strong>Full Stack with AI</strong></div>
            </div>
          </div>
        </section>

        <section className="section container" id="skills">
          <SectionTitle eyebrow="02 / Expertise" title="Technical Skills" text="The technologies I use to design and build modern web applications." />
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card reveal" style={{ '--delay': `${index * 80}ms` }} key={group.title}>
                <div className="skill-icon">{group.icon}</div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section container" id="projects">
          <SectionTitle eyebrow="03 / Selected Work" title="Featured Projects" text="Full stack applications built with practical CRUD and database workflows." />
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card reveal" key={project.title}>
                <div className={`project-preview ${project.variant}`}>
                  <div className="browser-bar"><i /><i /><i /></div>
                  <div className="preview-content">
                    {project.variant === 'employee' && <><aside /><div className="preview-main"><div className="preview-head" /><div className="preview-table"><i /><i /><i /><i /></div></div></>}
                    {project.variant === 'inventory' && <><aside /><div className="preview-main"><div className="preview-stats"><i /><i /><i /></div><div className="preview-chart" /></div></>}
                    {project.variant === 'commerce' && <><div className="shop-nav" /><div className="shop-grid"><i /><i /><i /><i /></div></>}
                  </div>
                </div>
                <div className="project-info">
                  <span className="project-number">0{index + 1}</span>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <span className="project-note">Repository link not provided</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section container" id="education">
          <SectionTitle eyebrow="04 / Academic Journey" title="Education" />
          <div className="timeline">
            {education.map((item, index) => (
              <article className="timeline-item reveal" key={item.title}>
                <div className="timeline-marker"><span>{index + 1}</span></div>
                <div className="timeline-card">
                  <span className="timeline-level">{item.level}</span>
                  <h3>{item.title}</h3>
                  <p>{item.place}</p>
                  <div><strong>{item.detail}</strong><time>{item.date}</time></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section container resume-section" id="resume">
          <div className="resume-card reveal">
            <div>
              <span className="eyebrow">Resume</span>
              <h2>Want to see the complete picture?</h2>
              <p>Download my resume for a detailed overview of my education, skills, and projects.</p>
            </div>
            <a className="btn primary" href="/Manachala-Fayaz-Resume.pdf" download><Icon name="download" /> Download My Resume</a>
          </div>
        </section>

        <section className="section container" id="contact">
          <SectionTitle eyebrow="05 / Get in Touch" title="Let's Work Together" text="Have an opportunity or project in mind? I'd be glad to hear from you." />
          <div className="contact-grid reveal">
            <div className="contact-info">
              <h3>Contact details</h3>
              <a href="mailto:fayaz.m2204@gmail.com"><span><Icon name="mail" /></span><div><small>Email</small><strong>fayaz.m2204@gmail.com</strong></div></a>
              <a href="tel:+918317504223"><span><Icon name="phone" /></span><div><small>Phone</small><strong>+91 8317504223</strong></div></a>
              <div className="location"><span><Icon name="pin" /></span><div><small>Location</small><strong>Hyderabad, Telangana, India</strong></div></div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>Name<input name="name" required placeholder="Your name" /></label>
                <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
              </div>
              <label>Subject<input name="subject" required placeholder="What is this about?" /></label>
              <label>Message<textarea name="message" required rows="5" placeholder="Tell me about your project or opportunity..." /></label>
              <button className="btn primary" type="submit">Send Message <Icon name="arrow" /></button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-content">
          <div className="brand footer-brand"><span>MF</span></div>
          <p>Designed &amp; built for the web.</p>
          <button onClick={() => scrollTo('home')}>Back to top <span>↑</span></button>
        </div>
      </footer>

      {showTop && <button className="back-top" onClick={() => scrollTo('home')} aria-label="Back to top">↑</button>}
    </>
  )
}

export default App
