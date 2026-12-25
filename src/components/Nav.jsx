import { NavLink, useLocation } from 'react-router-dom'
import { useTheme } from '../context/theme'

const links = [
  { to: '/influencers', label: 'Influencers' },
  { to: '/inspiration', label: 'Inspiration' },
  { to: '/brand-deals', label: 'Brand Deals' },
]

export default function Nav() {
  const { pathname } = useLocation()
  const { isDark, toggle } = useTheme()
  const landing = pathname === '/'
  const dark = landing || isDark

  const navBg = 'rgba(13,15,26,0.92)'
  const navBorder = '1px solid rgba(212,175,112,0.10)'

  return (
    <nav className="nav-root" style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      height: 'var(--nav-h)',
      background: navBg,
      backdropFilter: 'blur(24px) saturate(1.8)',
      WebkitBackdropFilter: 'blur(24px) saturate(1.8)',
      borderBottom: navBorder,
      display: 'flex',
      alignItems: 'center',
      padding: '0 28px',
      zIndex: 100,
      gap: 2,
      transition: 'background 0.4s, border-color 0.4s',
    }}>

      {/* Logo */}
      <NavLink to="/" style={{ marginRight: 'auto', display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
        <img src="/app_icon.png" alt="Logo" style={{
            width: 28, height: 28, borderRadius: 8, flexShrink: 0,
            border: '1px solid rgba(212,175,112,0.18)',
            objectFit: 'cover'
          }} />
          <span className="nav-brand-label" style={{
            fontWeight: 700, fontSize: 15, letterSpacing: '-0.4px',
            color: '#F5EDD6',
            fontFamily: 'var(--font-display)',
            transition: 'color 0.3s',
          }}>Dreams AI Influencer Kitchen</span>
      </NavLink>

      {/* Nav links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} className="nav-link" style={({ isActive }) => ({
            padding: '6px 14px',
            borderRadius: 8,
            fontSize: 14,
            fontWeight: isActive ? 600 : 500,
            color: isActive ? '#D4AF70' : 'rgba(245,237,214,0.45)',
            background: isActive ? 'rgba(212,175,112,0.10)' : 'transparent',
            transition: 'all 0.15s',
          })}>
            {l.label}
          </NavLink>
        ))}
      </div>

      {/* Right actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 8 }}>
        <NavLink to="/create" style={({ isActive }) => ({
          padding: '7px 16px', borderRadius: 980,
          background: isActive ? 'rgba(212,175,112,0.18)' : 'linear-gradient(135deg,#D4AF70,#C4973A)',
          color: isActive ? '#D4AF70' : '#0D0F1A',
          fontSize: 13, fontWeight: 700,
          textDecoration: 'none', letterSpacing: '-0.1px',
          boxShadow: isActive ? 'none' : '0 2px 8px rgba(212,175,112,0.25)',
          transition: 'all 0.15s',
        })}>+ Create</NavLink>

        <button
          onClick={e => toggle(e.clientX, e.clientY)}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{
            width: 40, height: 40, borderRadius: 10, border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'transparent', cursor: 'pointer',
            color: 'rgba(245,237,214,0.50)',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,175,112,0.10)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
        >
          {isDark ? (
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          ) : (
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"/>
              <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          )}
        </button>

        <NavLink to="/settings" title="Settings" style={({ isActive }) => ({
          width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: isActive ? 'rgba(212,175,112,0.12)' : 'transparent',
          color: isActive ? '#D4AF70' : 'rgba(245,237,214,0.50)',
          textDecoration: 'none', transition: 'all 0.15s',
        })}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,175,112,0.10)' }}
          onMouseLeave={e => { e.currentTarget.style.background = pathname === '/settings' ? 'rgba(212,175,112,0.12)' : 'transparent' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </NavLink>
      </div>
    </nav>
  )
}
