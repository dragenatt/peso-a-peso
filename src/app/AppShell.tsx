import { BookOpen, House, Target, User } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import { APP_NAME } from '../config/app'
import { useProgress } from '../features/progress/progressContext'
import { Brand } from '../ui/Brand'
import styles from './AppShell.module.css'
import { ProfileDialog } from './ProfileDialog'

const SECTIONS = [
  { to: '/', label: 'Inicio', icon: House, end: true },
  { to: '/aprender', label: 'Aprender', icon: BookOpen, end: false },
  { to: '/practicar', label: 'Practicar', icon: Target, end: false },
]

export function AppShell() {
  const { progress } = useProgress()
  const [profileOpen, setProfileOpen] = useState(false)
  const name = progress.profile.name
  const avatar = name ? <span className={styles.initial}>{name.charAt(0).toUpperCase()}</span> : <User aria-hidden="true" />

  return (
    <div className={styles.shell}>
      <a href="#contenido" className={styles.skip}>
        Saltar al contenido
      </a>

      <header className={styles.topbar}>
        <Link to="/" className={styles.brandLink} aria-label={`${APP_NAME}, ir al inicio`}>
          <Brand />
        </Link>
        <button type="button" className={styles.avatar} onClick={() => setProfileOpen(true)} aria-label="Tu perfil">
          {avatar}
        </button>
      </header>

      <nav className={styles.rail} aria-label="Secciones">
        <Link to="/" className={styles.brandLink} aria-label={`${APP_NAME}, ir al inicio`}>
          <Brand />
        </Link>
        <ul className={styles.railList}>
          {SECTIONS.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className={({ isActive }) => `${styles.railItem} ${isActive ? styles.active : ''}`}>
                <Icon aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <button type="button" className={styles.railProfile} onClick={() => setProfileOpen(true)}>
          <span className={styles.avatar} aria-hidden="true">
            {avatar}
          </span>
          {name ?? 'Tu perfil'}
        </button>
      </nav>

      <main id="contenido" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>

      <nav className={styles.tabbar} aria-label="Secciones">
        {SECTIONS.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `${styles.tab} ${isActive ? styles.active : ''}`}>
            <Icon aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      {profileOpen && <ProfileDialog onClose={() => setProfileOpen(false)} />}
    </div>
  )
}
