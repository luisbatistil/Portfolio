import { useEffect, useState } from 'react'
import lightPortrait from './assets/HeroProfile_Lightmode.png'
import darkPortrait from './assets/HeroProfile_DarkMode.jpg'
import './App.css'

const skills = [
  ['HTML', '5', '#f06529'],
  ['CSS', '3', '#2496ed'],
  ['JavaScript', 'JS', '#e9d44d'],
]

const experiences = [
  { title: 'Full Stack Web Developer', company: 'DLSU-WEBDEV', period: 'Aug 2026 — Present' },
  { title: 'Full Stack Web Developer', company: 'DLSU-WEBDEV', period: 'Aug 2026 — Present' },
  { title: 'Full Stack Web Developer', company: 'DLSU-WEBDEV', period: 'Aug 2026 — Present' },
  { title: 'Full Stack Web Developer', company: 'DLSU-WEBDEV', period: 'Aug 2026 — Present' },
]

const procedures = [
  'Initiation',
  'Planning',
  'Development',
]

function Icon({ name, className = '' }) {
  const common = { className: `icon ${className}`, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    sun: <><circle cx="12" cy="12" r="3.3" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>,
    moon: <path d="M20.6 15.8A8.8 8.8 0 0 1 8.2 3.4 8.8 8.8 0 1 0 20.6 15.8Z" />,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function Skill({ skill }) {
  const [label, mark, color] = skill
  return <div className="skill"><span>{label}</span><b style={{ backgroundColor: color }}>{mark}</b></div>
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

function ProcedureCard({ title, index }) {
  return <article className={`procedure-card procedure-${index + 1}`}>
    <span className="procedure-icon" aria-hidden="true">↪</span>
    <div>
      <h3>{index + 1}. {title.toLowerCase()}</h3>
      <p>AIUWHDIQWMAKWJDBHUAWINDKJW WJHDUYIAWNDKLKA WJHBUIDUAWQWJHLD AWDAWDAWDAWDAWJBDNAAWDAWDAWDAWDAWDAWDAWDAWDAWDA</p>
    </div>
  </article>
}

function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <main className="site-shell">
      <section className="hero-section" id="home">
        <header className="top-nav" aria-label="Primary navigation">
          <nav>
            <a className="active" href="#home">Home</a>
            <a href="#experience">Experience</a>
            <a href="#procedure">Procedure</a>
            <a href="#awards">Awards</a>
          </nav>
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme">
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
        </header>

        <div className="hero-content">
          <div className="portrait-wrap">
            <img className="portrait portrait-light" src={lightPortrait} alt="Portrait of the developer" />
            <img className="portrait portrait-dark" src={darkPortrait} alt="Portrait of the developer" />
          </div>

          <div className="intro-copy">
            <h1>A <em>very gud creative</em><br />developer</h1>
            <div className="accent-line" />
            <p>BSIT student passionate about<br className="desktop-break" /> technology, software development, and<br className="desktop-break" /> creating innovative solutions.</p>
          </div>
        </div>
      </section>

      <section className="skills-rail" aria-label="Technical skills">
        {skills.map((skill, index) => <Skill key={index} skill={skill} />)}
      </section>

      <section className="experience-section" id="experience">
        <div className="experience-heading">
          <p className="eyebrow"><span aria-hidden="true">⌁</span> Project History</p>
          <h2>Experience</h2>
          <p className="experience-intro">A timeline highlighting the key milestones, experiences, and progress throughout my project journey.</p>
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => <ExperienceCard key={index} experience={experience} />)}
          <button className="show-more" type="button">Show more</button>
        </div>
      </section>

      <section className="work-section">
        <div className="procedure-area" id="procedure">
          <div className="section-title">
            <p className="eyebrow"><span aria-hidden="true">◇</span> Procedure and steps</p>
            <h2>Procedures</h2>
            <p>The workflows that I follows</p>
          </div>
          <div className="procedure-list">
            {procedures.map((procedure, index) => <ProcedureCard key={procedure} title={procedure} index={index} />)}
          </div>
        </div>

        <div className="awards-area" id="awards">
          <div className="awards-heading">
            <p className="eyebrow"><span aria-hidden="true">◇</span> Awards</p>
            <h2>Awards &amp;<br className="desktop-award-break" /> Certificates</h2>
          </div>
          <div className="awards-list">
            {experiences.slice(0, 3).map((experience, index) => <ExperienceCard key={index} experience={experience} />)}
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
