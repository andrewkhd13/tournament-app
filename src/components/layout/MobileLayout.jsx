import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useSettings } from '../../context/SettingsContext'
import { useView } from '../../context/ViewContext'
import { Trophy, Users, Clock, Home, Shirt, Monitor } from 'lucide-react'
import TrophyIcon from '../ui/TrophyIcon'
import styles from './MobileLayout.module.css'

const navItems = [
  { to: '/',           label: 'главная',  icon: Home },
  { to: '/tournament', label: 'турнир',   icon: Trophy },
  { to: '/players',    label: 'игроки',   icon: Users },
  { to: '/history',    label: 'история',  icon: Clock },
  { to: '/my-club',    label: 'клуб',     icon: Shirt },
]

export default function MobileLayout() {
  const { user } = useAuth()
  const { appName } = useSettings()
  const { toggleMode } = useView()

  return (
    <div className={styles.root}>
      {/* Шапка */}
      <header className={styles.header}>
        <div className={styles.brand}>
          <TrophyIcon size={28} />
          <span className={styles.brandName}>{appName}</span>
        </div>
        <button className={styles.switchBtn} onClick={toggleMode} title="Переключить на десктоп">
          <Monitor size={16} strokeWidth={1.5} />
        </button>
      </header>

      {/* Контент */}
      <main className={styles.main}>
        <Outlet />
      </main>

      {/* Нижняя навигация */}
      <nav className={styles.bottomNav}>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
          >
            <Icon size={20} strokeWidth={1.5} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
