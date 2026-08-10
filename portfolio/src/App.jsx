import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import lightPortrait from './assets/HeroProfile_Lightmode.png'
import darkPortrait from './assets/HeroProfile_DarkMode.jpg'
import LogoLoop from './components/LogoLoop'
import SplitText from './components/SplitText'
import { SiAndroidstudio, SiApache, SiApachenetbeanside, SiC, SiCplusplus, SiCss, SiFigma, SiGit, SiGithub, SiHtml5, SiJavascript, SiMysql, SiNotion, SiOpenjdk, SiPhp, SiReact, SiShadcnui, SiTailwindcss, SiVercel } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import './App.css'

const techStack = [
  { name: 'HTML', mark: '5', color: '#f06529' },
  { name: 'CSS', mark: '3', color: '#1572b6' },
  { name: 'JavaScript', mark: 'JS', color: '#e5c925' },
  { name: 'React', mark: '⚛', color: '#149eca' },
  { name: 'Tailwind CSS', mark: '≈', color: '#38bdf8' },
  { name: 'GitHub', mark: 'GH', color: '#24292f' },
  { name: 'Git', mark: 'G', color: '#f05033' },
  { name: 'Vercel', mark: '▲', color: '#1b1b1b' },
  { name: 'Java', mark: 'J', color: '#e76f00' },
  { name: 'C', mark: 'C', color: '#5b70a6' },
  { name: 'C++', mark: 'C+', color: '#00599c' },
  { name: 'shadcn/ui', mark: 'S', color: '#232323' },
  { name: 'React Bits', mark: 'RB', color: '#b134ff' },
  { name: 'MySQL', mark: 'MY', color: '#00758f' },
  { name: 'PHP', mark: 'PHP', color: '#777bb4' },
  { name: 'Figma', mark: 'F', color: '#f24e1e' },
  { name: 'Notion', mark: 'N', color: '#1f1f1f' },
  { name: 'Android Studio', mark: 'A', color: '#3ddc84' },
  { name: 'VS Code', mark: '⌘', color: '#007acc' },
  { name: 'Apache', mark: 'A', color: '#d22128' },
  { name: 'NetBeans', mark: 'NB', color: '#1b6ac6' },
]

const techIcons = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  React: SiReact,
  'Tailwind CSS': SiTailwindcss,
  GitHub: SiGithub,
  Git: SiGit,
  Vercel: SiVercel,
  Java: SiOpenjdk,
  C: SiC,
  'C++': SiCplusplus,
  'shadcn/ui': SiShadcnui,
  MySQL: SiMysql,
  PHP: SiPhp,
  Figma: SiFigma,
  Notion: SiNotion,
  'Android Studio': SiAndroidstudio,
  'VS Code': VscVscode,
  Apache: SiApache,
  NetBeans: SiApachenetbeanside,
}

const experiences = [
  { title: 'Full Stack Web Developer', company: 'DLSU-WEBDEV', period: 'Aug 2026 — Present' },
  { title: 'Full Stack Web Developer', company: 'DLSU-WEBDEV', period: 'Aug 2026 — Present' },
  { title: 'Full Stack Web Developer', company: 'DLSU-WEBDEV', period: 'Aug 2026 — Present' },
  { title: 'Full Stack Web Developer', company: 'DLSU-WEBDEV', period: 'Aug 2026 — Present' },
]

const awards = [
  { title: 'Star Performer of the Year', date: 'May 2021' },
  { title: 'Best Beginner Hack', date: 'Apr 2021' },
  { title: 'Sketch Webpage Contest Winner', date: 'Nov 2020' },
  { title: 'Best Space App Winner', date: 'Sep 2021' },
]

const procedures = [
  { title: 'Discovery', description: 'We get clear on your goals, audience, and what will make the project successful.' },
  { title: 'Wireframe', description: 'The structure takes shape first, turning ideas into a simple and thoughtful user flow.' },
  { title: 'Design', description: 'Visual direction, interface details, and personality come together to bring it to life.' },
  { title: 'Development', description: 'The final design becomes a fast, functional, and responsive digital experience.' },
  { title: 'Quality Assurance', description: 'Every screen is tested for performance, accessibility, and a polished final delivery.' },
]

const navItems = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'experience', label: 'Experience', icon: 'user' },
  { id: 'procedure', label: 'Procedure', icon: 'grid' },
  { id: 'awards', label: 'Awards', icon: 'send' },
]

function Icon({ name, className = '' }) {
  const common = { className: `icon ${className}`, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    sun: <><circle cx="12" cy="12" r="3.3" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>,
    moon: <path d="M20.6 15.8A8.8 8.8 0 0 1 8.2 3.4 8.8 8.8 0 1 0 20.6 15.8Z" />,
    home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" />,
    user: <><circle cx="12" cy="8" r="3.2" /><path d="M5 21v-1.3a5.8 5.8 0 0 1 5.8-5.7h2.4a5.8 5.8 0 0 1 5.8 5.7V21Z" /></>,
    grid: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
    send: <path d="m22 2-7 20-4-9-9-4Z M11 13l5-5" />,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function ExperienceCard({ experience }) {
  return <article className="experience-card">
      <span className="paper-plane" aria-hidden="true">➤</span>
      <div className="experience-role">
        <h3>{experience.title}</h3>
        <p>{experience.company}</p>
      </div>
      <time>{experience.period}</time>
    </article>
}

function ProcedureCard({ procedure, index }) {
  return <article className={`procedure-card procedure-${index + 1}`}>
      <span className="procedure-icon" aria-hidden="true">↪</span>
      <div>
        <h3>{String(index + 1).padStart(2, '0')}. {procedure.title}</h3>
        <p>{procedure.description}</p>
      </div>
    </article>
}

function App() {
  const [dark, setDark] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const navRef = useRef(null)
  const linkRefs = useRef({})
  const procedureTrackRef = useRef(null)
  const themeButtonRef = useRef(null)
  const [indicatorLeft, setIndicatorLeft] = useState(0)

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const toggleTheme = () => {
    const button = themeButtonRef.current
    const nextTheme = !dark
    if (!document.startViewTransition || !button) {
      setDark(nextTheme)
      return
    }

    const { left, top, width, height } = button.getBoundingClientRect()
    document.documentElement.style.setProperty('--theme-reveal-x', `${left + width / 2}px`)
    document.documentElement.style.setProperty('--theme-reveal-y', `${top + height / 2}px`)
    document.documentElement.classList.add('theme-changing')
    const transition = document.startViewTransition(() => flushSync(() => setDark(nextTheme)))
    transition.finished.finally(() => document.documentElement.classList.remove('theme-changing'))
  }

  useEffect(() => {
    if (window.matchMedia('(max-width: 700px)').matches) {
      window.history.scrollRestoration = 'manual'
      window.scrollTo(0, 0)
    }
  }, [])

  useEffect(() => {
    const sections = navItems.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.05, 0.3, 0.6] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const link = linkRefs.current[activeSection]
      if (link) setIndicatorLeft(link.offsetLeft + 3)
    }
    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeSection])

  useEffect(() => {
    const track = procedureTrackRef.current
    const section = document.getElementById('procedure')
    if (!track || !section) return undefined

    let frameId
    const updateTrack = () => {
      frameId = undefined
      if (window.innerWidth <= 700) {
        track.style.transform = ''
        return
      }
      const rect = section.getBoundingClientRect()
      const travel = Math.max(track.scrollWidth - window.innerWidth + 170, 0)
      const progress = Math.min(1, Math.max(0, (window.innerHeight * .72 - rect.top) / (rect.height + window.innerHeight * .18)))
      track.style.transform = `translate3d(${-travel * progress}px, 0, 0)`
    }
    const requestUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateTrack)
    }
    updateTrack()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [])

  return (
    <main className="site-shell">
      <div className="initial-reveal" aria-hidden="true" />
      <section className="hero-section" id="home">
        <header className="top-nav" aria-label="Primary navigation">
          <nav ref={navRef}>
            <span className="nav-indicator" style={{ transform: `translateX(${indicatorLeft}px)` }} aria-hidden="true" />
            {navItems.map(({ id, label, icon }) => (
              <a key={id} ref={(element) => { linkRefs.current[id] = element }} className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={() => setActiveSection(id)}>
                <Icon name={icon} className="nav-icon" />
                <span className="nav-label"><span>{label}</span><span aria-hidden="true">{label}</span></span>
              </a>
            ))}
          </nav>
          <button ref={themeButtonRef} className="theme-toggle" onClick={toggleTheme} aria-label="Toggle color theme">
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
        </header>

        <div className="hero-content">
          <div className="portrait-wrap">
            <img className="portrait portrait-light" src={lightPortrait} alt="Portrait of the developer" />
            <img className="portrait portrait-dark" src={darkPortrait} alt="Portrait of the developer" />
          </div>

          <div className="intro-copy">
            <h1>
              <span className="heading-accent">I Don't Just Write<br />Code.</span>
              <span>I Build<br />Solutions.</span>
            </h1>
            <div className="accent-line" />
            <p>I build websites that move businesses forward. I<br className="desktop-break" /> design and develop modern, fast, and conversion-<br className="desktop-break" />focused websites that help brands stand out<br className="desktop-break" /> online.</p>
          </div>
        </div>
      </section>

      <section className="skills-rail" aria-label="Technical skills">
        <LogoLoop items={techStack.map((tech) => ({ ...tech, icon: techIcons[tech.name] }))} />
      </section>

      <section className="experience-section" id="experience">
        <div className="experience-heading">
          <p className="eyebrow"><span aria-hidden="true">⌁</span> <SplitText text="Project History" tag="span" splitType="words" delay={90} duration={.65} textAlign="left" /></p>
          <SplitText text="Experience" tag="h2" splitType="chars" delay={38} duration={.7} textAlign="left" />
          <SplitText text="A timeline highlighting the key milestones, experiences, and progress throughout my project journey." tag="p" className="experience-intro" splitType="words" delay={52} duration={.55} textAlign="left" />
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => <ExperienceCard key={index} experience={experience} />)}
          <button className="show-more" type="button">Show more</button>
        </div>
      </section>

      <section className="work-section">
        <div className="procedure-area" id="procedure">
          <div className="section-title">
            <p className="eyebrow"><span aria-hidden="true">◇</span> <SplitText text="Procedure and steps" tag="span" splitType="words" delay={80} duration={.65} textAlign="left" /></p>
            <SplitText text="Procedures" tag="h2" splitType="chars" delay={38} duration={.7} textAlign="left" />
            <SplitText text="The workflows that I follows" tag="p" splitType="words" delay={62} duration={.55} textAlign="left" />
          </div>
          <div className="procedure-viewport">
            <div className="procedure-list" ref={procedureTrackRef}>
              {procedures.map((procedure, index) => <ProcedureCard key={procedure.title} procedure={procedure} index={index} />)}
            </div>
          </div>
        </div>

        <div className="awards-area" id="awards">
          <div className="awards-heading">
            <p className="eyebrow"><span aria-hidden="true">◇</span> <SplitText text="Awards" tag="span" splitType="words" delay={90} duration={.65} textAlign="left" /></p>
            <h2><SplitText text="Awards &" tag="span" splitType="chars" delay={38} duration={.7} textAlign="left" /><br className="desktop-award-break" /> <SplitText text="Certificates" tag="span" splitType="chars" delay={38} duration={.7} textAlign="left" /></h2>
          </div>
          <div className="awards-list">
            {awards.map((award) => (
              <article className="award-row" key={award.title}>
                <h3>{award.title}</h3>
                <time>{award.date}</time>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
