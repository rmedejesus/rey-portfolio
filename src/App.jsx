import { useEffect, useRef, useState } from 'react'
import { profile, core, skills, highlight, jobs, projects } from './data.js'
import Hobbies from './Hobbies.jsx'
//import profilePic from './public/profile-pic.jpg'
//import reactLogo from './public/react-logo.png'

const routes = {
  '/about': () => ({ ...profile }),
  '/skills/core': () => highlight,
  '/experience': () => jobs.map(({ company, role, when }) => ({ company, role, when })),
  '/projects': () => projects.map(({ name, stack }) => ({ name, stack })),
}

function Console() {
  const [path, setPath] = useState('/about')
  const [out, setOut] = useState('')
  const [run, setRun] = useState(0)
  useEffect(() => {
    const full = JSON.stringify(routes[path](), null, 2)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setOut(full)
    let i = 0
    const t = setInterval(() => {
      i += 6
      setOut(full.slice(0, i))
      if (i >= full.length) clearInterval(t)
    }, 12)
    return () => clearInterval(t)
  }, [path, run])
  return (
    <div className="console">
      <p>Try my API. Pick a request:</p>
      <div className="row">
        {Object.keys(routes).map(r => (
          <button key={r} aria-pressed={r === path} onClick={() => { setPath(r); setRun(run + 1) }}>GET {r}</button>
        ))}
      </div>
      <pre tabIndex="0">{out}</pre>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState(0)
  const [group, setGroup] = useState('All')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(0)
  const [tech, setTech] = useState('All')
  const [copied, setCopied] = useState('Copy email')
  const list = Object.entries(skills)
    .filter(([g]) => group === 'All' || g === group)
    .flatMap(([, s]) => s)
    .filter(s => s.toLowerCase().includes(query.toLowerCase()))
  const shown = projects.filter(p => tech === 'All' || p.stack.includes(tech))
  const chips = (items, value, set) => (
    <div className="row">
      {items.map(i => <button key={i} aria-pressed={i === value} onClick={() => set(i)}>{i}</button>)}
    </div>
  )
  const copy = () => navigator.clipboard.writeText(profile.email)
    .then(() => setCopied('Email copied'), () => setCopied('Select the address to copy'))

  return (
    <>
      <Hobbies />
      <nav>{['core', 'skills', 'experience', 'projects', 'contact'].map(s => <a key={s} href={'#' + s}>{s}</a>)}</nav>
      <main>
        <header>
          <div>
            <div class="card">
              <img src={`${import.meta.env.BASE_URL}profile-pic.jpg`} alt="Profile Picture" />
            </div>
            <h1>{profile.name}</h1>
            <p>{profile.role} with {profile.experience} of experience, building APIs with C# and .NET.</p>
          </div>
          <Console />
        </header>

        <section id="core">
          <h2>What I do best</h2>
          {chips(core.map(c => c.title), core[tab].title, t => setTab(core.findIndex(c => c.title === t)))}
          <div className="split"><p>{core[tab].text}</p><pre>{core[tab].code}</pre></div>
        </section>

        <section id="skills">
          <h2>Tech stack</h2>
          {chips(['All', ...Object.keys(skills)], group, setGroup)}
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search skills" aria-label="Search skills" />
          <ul className="skills">
            {list.map(s => <li key={s} className={highlight.includes(s) ? 'hot' : ''}>{s}</li>)}
          </ul>
          {!list.length && <p>No match. Clear the search or choose All.</p>}
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <ol className="trail">
            {jobs.map((j, i) => (
              <li key={j.company} className={open === i ? 'open' : ''}>
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <strong>{j.company}</strong><span>{j.role}, {j.when}</span>
                </button>
                {open === i && <ul>{j.points.map(p => <li key={p}>{p}</li>)}</ul>}
              </li>
            ))}
          </ol>
          <p>{profile.education}</p>
        </section>

        <section id="projects">
          <h2>Selected work</h2>
          {chips(['All', 'C#', 'REST APIs', 'MongoDB', 'MS SQL'], tech, setTech)}
          <div className="cards">
            {shown.map(p => (
              <article key={p.name}><h3>{p.name}</h3><p>{p.text}</p><small>{p.stack.join(', ')}</small></article>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Let’s build something</h2>
          <p>Contact me at: <a href={'mailto:' + profile.email}>{profile.email}</a></p>
          <button onClick={copy}>{copied}</button>
        </section>
      </main>

      <footer>
        <p class="footer-built">Built with <img src={`${import.meta.env.BASE_URL}react-logo.png`} alt="React" />, hosted on GitHub Pages.</p>
        <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </footer>
    </>
  )
}
