import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useSettings } from '../../context/SettingsContext'
import { useView } from '../../context/ViewContext'
import { Trophy, Users, Clock, Home, LogOut, Shield, Shirt, Smartphone } from 'lucide-react'
import TrophyIcon from '../ui/TrophyIcon'
import styles from './AppLayout.module.css'

const generalItems = [
  { to: '/',          label: 'главная',         icon: Home },
  { to: '/tournament', label: 'текущий турнир',  icon: Trophy },
  { to: '/players',   label: 'игроки',          icon: Users },
  { to: '/history',   label: 'история турниров', icon: Clock },
]

export default function AppLayout() {
  const { user, logout, isAdmin } = useAuth()
  const { appName } = useSettings()
  const { toggleMode } = useView()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className={styles.root}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <TrophyIcon size={34} />
          <span className={styles.brandName}>{appName}</span>
        </div>

        <nav className={styles.nav}>
          <p className={styles.navSection}>общий</p>
          {generalItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ''}`
              }
            >
              <Icon size={16} strokeWidth={1.5} />
              <span>{label}</span>
            </NavLink>
          ))}

          <div className={styles.divider} />
          <p className={styles.navSection}>мой клуб</p>
          <NavLink
            to="/my-club"
            className={({ isActive }) =>
              `${styles.navItem} ${styles.navItemAccent} ${isActive ? styles.active : ''}`
            }
          >
            <Shirt size={16} strokeWidth={1.5} />
            <span>{user?.playerName}</span>
          </NavLink>
        </nav>

        <div className={styles.user}>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>
              {isAdmin ? <Shield size={14} strokeWidth={1.5} /> : user?.playerName?.[0] || '?'}
            </div>
            <div className={styles.userText}>
              <p className={styles.userName}>
                {isAdmin ? 'администратор' : user?.playerName}
              </p>
              <p className={styles.userRole}>{user?.username}</p>
            </div>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout} title="выйти">
            <LogOut size={15} strokeWidth={1.5} />
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>

      {/* Плавающая кнопка переключения на мобильную версию.
          Вынесена из .sidebar намеренно: .sidebar скрывается через
          display:none на узких экранах, и кнопка внутри неё была
          недостижима, если десктопная версия открывалась на телефоне. */}
      <button
        className={styles.floatingMobileBtn}
        onClick={toggleMode}
        title="переключить на мобильную версию"
      >
        <Smartphone size={18} strokeWidth={1.5} />
      </button>
    </div>
  )
}
