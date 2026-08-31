import { Bell, LogOut, Menu, Shield } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Header({ title, subtitle, onMobileMenu }) {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()
  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <header style={{
      background: '#FFFFFF',
      borderBottom: '1px solid #E2E8F0',
      height: 60,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      gap: 16,
      position: 'sticky',
      top: 0,
      zIndex: 30,
      flexShrink: 0,
      boxShadow: '0 1px 3px 0 rgba(15,23,42,0.04)',
    }}>

      {/* Left — page identity */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
        <button
          onClick={onMobileMenu}
          aria-label="Open menu"
          className="lg:hidden"
          style={{
            padding: 6, borderRadius: 8, border: 'none', background: 'transparent',
            color: '#64748B', cursor: 'pointer', display: 'flex', alignItems: 'center', flexShrink: 0,
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#F1F5F9'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <Menu size={18} />
        </button>

        <div style={{ minWidth: 0 }}>
          <h1 style={{
            fontSize: 15,
            fontWeight: 700,
            color: '#1C2B3A',
            lineHeight: 1.2,
            letterSpacing: '-0.01em',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {title}
          </h1>
          {subtitle && (
            <p style={{
              fontSize: 11.5,
              color: '#94A3B8',
              lineHeight: 1.4,
              marginTop: 2,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }} className="hidden sm:block">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right — actions + user */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>

        {/* Bell */}
        <button
          aria-label="Notifications"
          style={{
            padding: 8, borderRadius: 8, border: 'none', background: 'transparent',
            color: '#94A3B8', cursor: 'pointer', display: 'flex', alignItems: 'center',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#F1F5F9'; e.currentTarget.style.color = '#64748B' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94A3B8' }}
        >
          <Bell size={16} strokeWidth={1.8} />
        </button>

        {/* Divider */}
        <div style={{ width: 1, height: 20, background: '#E2E8F0', margin: '0 6px' }} />

        {/* User chip */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '5px 10px', borderRadius: 8, cursor: 'default',
          transition: 'background 0.15s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: '#0E5E5E',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 11, fontWeight: 700,
            flexShrink: 0, userSelect: 'none',
          }}>
            {user?.username?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="hidden sm:block" style={{ lineHeight: 1 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: '#1C2B3A', lineHeight: 1.3 }}>
              {user?.username}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginTop: 2 }}>
              {isAdmin && <Shield size={8} color="#0E5E5E" />}
              <span style={{
                fontSize: 10.5,
                fontWeight: 500,
                color: isAdmin ? '#0E5E5E' : '#94A3B8',
                lineHeight: 1,
              }}>
                {user?.role}
              </span>
            </div>
          </div>
        </div>

        {/* Sign out */}
        <button
          onClick={handleLogout}
          title="Sign out"
          aria-label="Sign out"
          style={{
            padding: 8, borderRadius: 8, border: 'none', background: 'transparent',
            color: '#94A3B8', cursor: 'pointer', display: 'flex', alignItems: 'center',
            transition: 'all 0.15s', marginLeft: 2,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#FEF2F2'; e.currentTarget.style.color = '#EF4444' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94A3B8' }}
        >
          <LogOut size={15} strokeWidth={1.8} />
        </button>
      </div>
    </header>
  )
}
