import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Lang, Project } from './data'
import { education, experience, langColor, languages, profile, projects, skills } from './data'

type Section = 'me' | 'internship' | 'experience' | 'projects' | 'skills' | 'education' | 'contact' | 'github' | 'cv' | 'help'

const SECTIONS: { id: Section; glyph: string; label: Record<Lang, string> }[] = [
  { id: 'me', glyph: '◐', label: { en: 'me', fr: 'moi' } },
  { id: 'internship', glyph: '◈', label: { en: 'internship', fr: 'stage' } },
  { id: 'experience', glyph: '▤', label: { en: 'experience', fr: 'expérience' } },
  { id: 'projects', glyph: '⌘', label: { en: 'projects', fr: 'projets' } },
  { id: 'skills', glyph: '⚙', label: { en: 'skills', fr: 'compétences' } },
  { id: 'education', glyph: '◇', label: { en: 'education', fr: 'formation' } },
  { id: 'contact', glyph: '✉', label: { en: 'contact', fr: 'contact' } },
  { id: 'github', glyph: '⑂', label: { en: 'github', fr: 'github' } },
  { id: 'cv', glyph: '⇩', label: { en: 'cv', fr: 'cv' } },
  { id: 'help', glyph: '?', label: { en: 'help', fr: 'aide' } },
]

const ALIASES: Record<string, Section> = Object.fromEntries(
  SECTIONS.flatMap((s) => [
    [s.id, s.id],
    [s.label.fr, s.id],
    [s.label.fr.normalize('NFD').replace(/[̀-ͯ]/g, ''), s.id],
  ]),
)
Object.assign(ALIASES, { stage: 'internship', about: 'me', whoami: 'me', ls: 'help', resume: 'cv', projets: 'projects', gh: 'github', mail: 'contact' })

const UI = {
  en: {
    online: 'online',
    tip: 'type help, or press /',
    run: 'Run',
    copy: 'Copy link',
    copied: 'Copied',
    close: 'close',
    quick: 'Quick access',
    unknown: (c: string) => `command not found: ${c}. Type help to list commands.`,
    footer: 'Built with React, TypeScript and Vite. No servers were harmed.',
    theme: { light: 'Light', dark: 'Dark' },
  },
  fr: {
    online: 'en ligne',
    tip: 'tapez aide, ou appuyez sur /',
    run: 'Exécuter',
    copy: 'Copier le lien',
    copied: 'Copié',
    close: 'fermer',
    quick: 'Accès rapide',
    unknown: (c: string) => `commande introuvable : ${c}. Tapez aide pour la liste.`,
    footer: 'Construit avec React, TypeScript et Vite. Aucun serveur n’a été maltraité.',
    theme: { light: 'Clair', dark: 'Sombre' },
  },
}

function safeGet(k: string) {
  try { return localStorage.getItem(k) } catch { return null }
}
function safeSet(k: string, v: string) {
  try { localStorage.setItem(k, v) } catch { /* storage unavailable */ }
}
function hashSection(): Section | null {
  const h = window.location.hash.replace(/^#\/?/, '')
  return (ALIASES[h] as Section) ?? null
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (safeGet('lang') as Lang) || (navigator.language.startsWith('fr') ? 'fr' : 'en'))
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (safeGet('theme') as 'light' | 'dark') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  const [section, setSection] = useState<Section | null>(hashSection)
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [hIndex, setHIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const t = UI[lang]

  useEffect(() => { document.documentElement.dataset.theme = theme; safeSet('theme', theme) }, [theme])
  useEffect(() => { document.documentElement.lang = lang; safeSet('lang', lang) }, [lang])

  const open = useCallback((s: Section | null, scroll = true) => {
    setSection(s)
    setError('')
    const target = s ? `#${s}` : window.location.pathname
    if (window.location.hash !== (s ? `#${s}` : '')) history_replace(target)
    if (s && scroll) requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [])

  useEffect(() => {
    const onHash = () => setSection(hashSection())
    const onKey = (e: KeyboardEvent) => {
      const typing = document.activeElement === inputRef.current
      if (e.key === '/' && !typing) { e.preventDefault(); inputRef.current?.focus() }
      if (e.key === 'Escape') { open(null, false); inputRef.current?.blur() }
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('hashchange', onHash); window.removeEventListener('keydown', onKey) }
  }, [open])

  const commands = useMemo(() => [...new Set([...SECTIONS.map((s) => s.label[lang]), 'clear'])], [lang])

  function run(raw: string) {
    const cmd = raw.trim().replace(/^\//, '').toLowerCase()
    if (!cmd) return
    setHistory((h) => [cmd, ...h].slice(0, 20))
    setHIndex(-1)
    setInput('')
    if (cmd === 'clear' || cmd === 'exit') return open(null, false)
    if (cmd === 'theme') return setTheme(theme === 'dark' ? 'light' : 'dark')
    if (cmd === 'fr' || cmd === 'en') return setLang(cmd)
    const s = ALIASES[cmd] ?? ALIASES[cmd.split(/\s+/)[0]]
    if (s) open(s)
    else setError(t.unknown(cmd))
  }

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Tab') {
      const v = input.replace(/^\//, '').toLowerCase()
      const match = commands.find((c) => c.startsWith(v) && v)
      if (match) { e.preventDefault(); setInput(match) }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const i = Math.min(hIndex + 1, history.length - 1)
      if (history[i]) { setHIndex(i); setInput(history[i]) }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const i = hIndex - 1
      setHIndex(Math.max(i, -1))
      setInput(i >= 0 ? history[i] : '')
    }
  }

  const suggestion = useMemo(() => {
    const v = input.replace(/^\//, '').toLowerCase()
    return v ? commands.filter((c) => c.startsWith(v) && c !== v).slice(0, 5) : []
  }, [input, commands])

  return (
    <div className="page">
      <div className="toolbar">
        <div className="seg" role="group" aria-label="Language">
          {(['fr', 'en'] as Lang[]).map((l) => (
            <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
        <button className="ghost" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
          {theme === 'dark' ? '☀ ' + t.theme.light : '☾ ' + t.theme.dark}
        </button>
      </div>

      <header className="hero">
        <p className="status"><span className="dot" aria-hidden /> {t.online} · {profile.status[lang]}</p>
        <h1 className="name" aria-label={profile.name}>
          <span className="name-first">{profile.name.split(' ')[0]}</span>{' '}
          <span className="name-last">{profile.name.split(' ').slice(1).join(' ')}</span>
          <span className="caret" aria-hidden />
        </h1>
        <p className="role">{profile.role[lang]}</p>
        <div className="bio">{profile.bio[lang].map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
        <p className="links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`https://github.com/${profile.githubUser}`} target="_blank" rel="noreferrer">github.com/{profile.githubUser}</a>
          {profile.linkedin && <a href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer">{profile.linkedin}</a>}
          <span>{profile.location}</span>
        </p>
      </header>

      <form className="prompt" onSubmit={(e) => { e.preventDefault(); run(input) }}>
        <label htmlFor="cmd" className="ps1">visitor@{profile.handle}:~$</label>
        <div className="field">
          <input
            id="cmd"
            ref={inputRef}
            value={input}
            onChange={(e) => { setInput(e.target.value); setError('') }}
            onKeyDown={onInputKey}
            placeholder={t.tip}
            autoComplete="off"
            spellCheck={false}
            aria-describedby="cmd-hint"
          />
          {suggestion.length > 0 && (
            <ul className="suggest" id="cmd-hint">
              {suggestion.map((s) => <li key={s}><button type="button" onClick={() => run(s)}>{s}</button></li>)}
            </ul>
          )}
        </div>
        <kbd aria-hidden>/</kbd>
        <button type="submit" className="run" disabled={!input.trim()}>⏎ {t.run}</button>
      </form>
      {error && <p className="err" role="alert">{error}</p>}

      {section && (
        <Panel ref={panelRef} section={section} lang={lang} onClose={() => open(null, false)} onOpen={open} />
      )}

      <nav className="quick" aria-label={t.quick}>
        <h2>{t.quick}</h2>
        <div className="grid">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={section === s.id ? 'page' : undefined}
              onClick={(e) => { e.preventDefault(); open(s.id) }}>
              <span className="glyph" aria-hidden>{s.glyph}</span>{s.label[lang]}
            </a>
          ))}
        </div>
      </nav>

      <footer>{t.footer}</footer>
    </div>
  )
}

function history_replace(target: string) {
  try { window.history.replaceState(null, '', target) } catch { window.location.hash = target }
}

// ------------------------------------------------------------------ panel

type PanelProps = { section: Section; lang: Lang; onClose: () => void; onOpen: (s: Section) => void; ref: React.Ref<HTMLElement> }

const TITLES: Record<Section, Record<Lang, string>> = {
  me: { en: 'About me', fr: 'À propos' },
  internship: { en: 'Internship', fr: 'Stage' },
  experience: { en: 'Experience', fr: 'Expérience' },
  projects: { en: 'Projects', fr: 'Projets' },
  skills: { en: 'Skills', fr: 'Compétences' },
  education: { en: 'Education', fr: 'Formation' },
  contact: { en: 'Contact', fr: 'Contact' },
  github: { en: 'GitHub', fr: 'GitHub' },
  cv: { en: 'CV', fr: 'CV' },
  help: { en: 'Help', fr: 'Aide' },
}

function Panel({ section, lang, onClose, onOpen, ref }: PanelProps) {
  const [copied, setCopied] = useState(false)
  const t = UI[lang]
  async function copy() {
    try { await navigator.clipboard.writeText(window.location.href.split('#')[0] + '#' + section); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard refused */ }
  }
  return (
    <section className="panel" ref={ref} aria-labelledby="panel-title" key={section}>
      <div className="panel-head">
        <div>
          <h2 id="panel-title">{TITLES[section][lang]}</h2>
          <code>cat /var/data/{section}</code>
        </div>
        <div className="panel-actions">
          <button className="ghost" onClick={copy}>{copied ? '✓ ' + t.copied : '⧉ ' + t.copy}</button>
          <button className="ghost" onClick={onClose}>✕ {t.close} <kbd>esc</kbd></button>
        </div>
      </div>
      <Body section={section} lang={lang} onOpen={onOpen} />
    </section>
  )
}

function Say({ children }: { children: React.ReactNode }) {
  return <p className="say"><span className="who">{profile.handle} &gt;</span><span>{children}</span></p>
}

function Body({ section, lang, onOpen }: { section: Section; lang: Lang; onOpen: (s: Section) => void }) {
  const fr = lang === 'fr'
  switch (section) {
    case 'me':
      return (
        <>
          <Say>{fr ? 'Développeur .NET, étudiant en M2 à Toulouse, et curieux de tout ce qui transforme des données brutes en outils utiles.' : 'A .NET developer, an M2 student in Toulouse, and curious about anything that turns raw data into useful tools.'}</Say>
          {profile.bio[lang].map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <h3>{fr ? 'Langues' : 'Languages'}</h3>
          <dl className="kv">{languages.map((l) => <div key={l.name.en}><dt>{l.name[lang]}</dt><dd>{l.level[lang]}</dd></div>)}</dl>
          <h3>{fr ? 'En dehors du code' : 'Outside the code'}</h3>
          <p>{fr ? 'Je prépare une chaîne YouTube qui explique des concepts d’ingénierie logicielle, comme les index SQL Server en clustered et non-clustered.' : 'I am building a YouTube channel that explains software engineering concepts, such as clustered vs non-clustered SQL Server indexes.'}</p>
        </>
      )
    case 'internship':
      return (
        <>
          <Say>{profile.status[lang]}.</Say>
          <dl className="kv">
            <div><dt>{fr ? 'Durée' : 'Length'}</dt><dd>{fr ? '6 mois (stage de fin d’études M2 MIAGE)' : '6 months (end-of-studies M2 MIAGE internship)'}</dd></div>
            <div><dt>{fr ? 'Début' : 'Start'}</dt><dd>{fr ? '22 mars 2027' : '22 March 2027'}</dd></div>
            <div><dt>{fr ? 'Lieu' : 'Where'}</dt><dd>{fr ? 'Toulouse ou Paris, ou à distance à l’étranger' : 'Toulouse or Paris, or fully remote abroad'}</dd></div>
            <div><dt>{fr ? 'Rôles' : 'Roles'}</dt><dd>{fr ? 'Back end / full-stack .NET, ingénierie IA & logicielle, UI/UX' : 'Back end / full-stack .NET, AI & software engineering, UI/UX'}</dd></div>
            <div><dt>{fr ? 'Langues de travail' : 'Working languages'}</dt><dd>{fr ? 'Anglais, français, coréen' : 'English, French, Korean'}</dd></div>
          </dl>
          <p>{fr ? 'Ce que j’apporte : de l’expérience pro sur des back ends en production, l’habitude des tests et de la CI, et l’envie de travailler sur des pipelines de données et d’IA concrets.' : 'What I bring: professional experience on production back ends, a habit of tests and CI, and a real interest in practical data and AI pipelines.'}</p>
          <p><button className="link" onClick={() => onOpen('contact')}>{fr ? 'Me contacter' : 'Get in touch'}</button></p>
        </>
      )
    case 'experience':
      return (
        <ol className="timeline">
          {experience.map((j) => (
            <li key={j.org}>
              <span className="when">{j.when}</span>
              <div>
                <h3>{j.title[lang]}</h3>
                <p className="org">{j.org}</p>
                <ul>{j.points[lang].map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      )
    case 'projects':
      return (
        <>
          <Say>{fr ? 'Une sélection de projets d’équipe et personnels. Le premier est mon projet de fond.' : 'A selection of team and personal projects. The first one is my main project.'}</Say>
          <div className="projects">{projects.map((p) => <ProjectCard key={p.id} p={p} lang={lang} />)}</div>
        </>
      )
    case 'skills':
      return (
        <dl className="skills">
          {skills.map((g) => (
            <div key={g.group.en}>
              <dt>{g.group[lang]}</dt>
              <dd>{g.items.map((i) => <span className="chip" key={i}>{i}</span>)}</dd>
            </div>
          ))}
        </dl>
      )
    case 'education':
      return (
        <ol className="timeline">
          {education.map((e) => (
            <li key={e.org}>
              <span className="when">{e.when}</span>
              <div><h3>{e.title[lang]}</h3><p className="org">{e.org}</p><p>{e.note[lang]}</p></div>
            </li>
          ))}
        </ol>
      )
    case 'contact':
      return (
        <>
          <Say>{fr ? 'Le plus simple est un e-mail. Je réponds en français, anglais ou coréen.' : 'Email is easiest. I answer in English, French or Korean.'}</Say>
          <dl className="kv">
            <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
            <div><dt>GitHub</dt><dd><a href={`https://github.com/${profile.githubUser}`} target="_blank" rel="noreferrer">github.com/{profile.githubUser}</a></dd></div>
            {profile.linkedin && <div><dt>LinkedIn</dt><dd><a href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer">{profile.linkedin}</a></dd></div>}
            <div><dt>{fr ? 'Ville' : 'City'}</dt><dd>{profile.location}</dd></div>
          </dl>
        </>
      )
    case 'github':
      return <GitHub lang={lang} />
    case 'cv':
      return profile.cvUrl ? (
        <Say><a href={profile.cvUrl} target="_blank" rel="noreferrer">{fr ? 'Ouvrir le CV (PDF)' : 'Open the CV (PDF)'}</a></Say>
      ) : (
        <Say>{fr ? 'CV envoyé sur demande : ' : 'CV available on request: '}<a href={`mailto:${profile.email}?subject=CV`}>{profile.email}</a></Say>
      )
    case 'help':
      return (
        <>
          <Say>{fr ? 'Tapez une commande dans le terminal ou cliquez sur un raccourci.' : 'Type a command in the terminal or click a shortcut.'}</Say>
          <dl className="kv mono">
            {SECTIONS.map((s) => <div key={s.id}><dt>{s.label[lang]}</dt><dd>{TITLES[s.id][lang]}</dd></div>)}
            <div><dt>theme</dt><dd>{fr ? 'Basculer clair / sombre' : 'Toggle light / dark'}</dd></div>
            <div><dt>fr · en</dt><dd>{fr ? 'Changer de langue' : 'Switch language'}</dd></div>
            <div><dt>clear</dt><dd>{fr ? 'Fermer le panneau (ou Échap)' : 'Close the panel (or Esc)'}</dd></div>
          </dl>
          <p className="muted">{fr ? 'Raccourcis : / pour le terminal, Tab pour compléter, ↑ ↓ pour l’historique.' : 'Shortcuts: / focuses the terminal, Tab completes, ↑ ↓ browse history.'}</p>
        </>
      )
  }
}

function ProjectCard({ p, lang }: { p: Project; lang: Lang }) {
  return (
    <article className={p.featured ? 'card featured' : 'card'}>
      <header>
        <h3>{p.repo ? <a href={`https://github.com/${profile.githubUser}/${p.repo}`} target="_blank" rel="noreferrer">{p.name}</a> : p.name}</h3>
        <span className="year">{p.year}</span>
      </header>
      {p.team && <p className="team">{p.team[lang]}</p>}
      <p>{p.summary[lang]}</p>
      <ul>{p.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="stack">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</p>
    </article>
  )
}

// ------------------------------------------------------------------ github

type Repo = { name: string; description: string | null; language: string | null; fork: boolean; html_url: string; stargazers_count: number; pushed_at: string }
type User = { public_repos: number; followers: number; created_at: string; bio: string | null; avatar_url: string }

function GitHub({ lang }: { lang: Lang }) {
  const fr = lang === 'fr'
  const [state, setState] = useState<'loading' | 'live' | 'offline'>('loading')
  const [user, setUser] = useState<User | null>(null)
  const [repos, setRepos] = useState<Repo[]>([])
  const [avatarOk, setAvatarOk] = useState(true)

  useEffect(() => {
    let alive = true
    const base = `https://api.github.com/users/${profile.githubUser}`
    Promise.all([fetch(base), fetch(`${base}/repos?per_page=100&sort=pushed`)])
      .then(async ([u, r]) => {
        if (!u.ok || !r.ok) throw new Error('github')
        const [ud, rd] = await Promise.all([u.json(), r.json()])
        if (alive) { setUser(ud); setRepos(rd); setState('live') }
      })
      .catch(() => alive && setState('offline'))
    return () => { alive = false }
  }, [])

  // Live repos first; curated projects fill in anything not public yet.
  const live = new Map(repos.map((r) => [r.name.toLowerCase(), r]))
  const curated: Repo[] = projects.filter((p) => p.repo && !live.has(p.repo.toLowerCase())).map((p) => ({
    name: p.repo!, description: p.summary[lang], language: p.lang, fork: false,
    html_url: `https://github.com/${profile.githubUser}/${p.repo}`, stargazers_count: -1, pushed_at: '',
  }))
  const list = [...repos, ...curated]
  const since = user ? new Date(user.created_at).toLocaleDateString(fr ? 'fr-FR' : 'en-GB', { month: 'long', year: 'numeric' }) : '—'

  return (
    <>
      <Say>
        {state === 'loading' && (fr ? 'Connexion à l’API GitHub…' : 'Contacting the GitHub API…')}
        {state === 'live' && (fr ? 'Récupéré en direct depuis l’API GitHub : ce que tu vois est à jour.' : 'Fetched live from the GitHub API, so this is up to date.')}
        {state === 'offline' && (fr ? 'API GitHub injoignable ici : voici la liste locale des dépôts.' : 'GitHub API unreachable here, showing the local repository list.')}
      </Say>
      <div className="gh-profile">
        {user?.avatar_url && avatarOk ? <img src={user.avatar_url} alt="" width={56} height={56} onError={() => setAvatarOk(false)} /> : <span className="avatar" aria-hidden>JS</span>}
        <div>
          <a className="gh-handle" href={`https://github.com/${profile.githubUser}`} target="_blank" rel="noreferrer">@{profile.githubUser}</a>
          <p className="muted">{user?.bio || profile.role[lang]}</p>
        </div>
        <dl className="gh-stats">
          <div><dt>{fr ? 'dépôts publics' : 'public repos'}</dt><dd>{user ? user.public_repos : list.length}</dd></div>
          <div><dt>{fr ? 'abonnés' : 'followers'}</dt><dd>{user ? user.followers : '—'}</dd></div>
          <div><dt>{fr ? 'sur GitHub depuis' : 'on GitHub since'}</dt><dd>{since}</dd></div>
        </dl>
      </div>
      <div className="repos">
        {list.map((r) => (
          <a className="repo" key={r.name} href={r.html_url} target="_blank" rel="noreferrer">
            <span className="repo-name">{r.name}{r.fork && <em className="tag">fork</em>}</span>
            <span className="repo-desc">{r.description || (fr ? 'Pas de description.' : 'No description.')}</span>
            <span className="repo-meta">
              {r.language && <span><i style={{ background: langColor[r.language] ?? '#888' }} />{r.language}</span>}
              {r.stargazers_count > 0 && <span>★ {r.stargazers_count}</span>}
            </span>
          </a>
        ))}
      </div>
    </>
  )
}
