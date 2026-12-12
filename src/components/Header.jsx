import { useTheme } from '../context/ThemeContext'

function MenuIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function BellIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}

function UserIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function SunIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

function MoonIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function ChevronDownIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

export function Header({ onMenuClick, pageTitle }) {
  const { resolvedTheme, toggleTheme } = useTheme()

  return (
    <header className="app-header" role="banner">
      <div className="header-left">
        <button
          className="header-menu-btn"
          onClick={onMenuClick}
          aria-label="Open menu"
          aria-expanded="false"
        >
          <MenuIcon className="icon" aria-hidden="true" />
        </button>
        <h1 className="page-title">{pageTitle}</h1>
      </div>

      <div className="header-right">
        <div className="header-actions">
          <button className="icon-btn" aria-label="Notifications">
            <BellIcon className="icon" aria-hidden="true" />
          </button>

          <div className="theme-toggle-header">
            <button
              className="icon-btn theme-btn"
              onClick={toggleTheme}
              aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {resolvedTheme === 'dark' ? <SunIcon className="icon" aria-hidden="true" /> : <MoonIcon className="icon" aria-hidden="true" />}
            </button>
          </div>

          <div className="user-menu dropdown">
            <button
              className="user-btn"
              aria-haspopup="true"
              aria-expanded="false"
            >
              <div className="avatar">
                <UserIcon className="icon" aria-hidden="true" />
              </div>
              <span className="user-name">Admin</span>
              <ChevronDownIcon className="icon" aria-hidden="true" />
            </button>
            <div className="dropdown-menu" role="menu">
              <button className="dropdown-item" role="menuitem">
                <UserIcon className="icon" aria-hidden="true" />
                Profile
              </button>
              <button className="dropdown-item" role="menuitem">
                <SunIcon className="icon" aria-hidden="true" />
                Appearance
              </button>
              <div className="dropdown-divider" />
              <button className="dropdown-item danger" role="menuitem">
                <UserIcon className="icon" aria-hidden="true" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}