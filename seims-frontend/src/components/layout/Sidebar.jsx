import {
  Activity, AlertTriangle, BarChart3,
  Cpu, Database, Gauge, LayoutDashboard, LogOut,
  MapPin, Menu, Settings, Tag, Users, Wrench, Zap, X
} from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { label: 'Dashboard',       icon: LayoutDashboard, to: '/dashboard' },
  { label: 'Equipment',       section: true },
  { label: 'All Equipment',   icon: Database,        to: '/equipment',       indent: true },
  { label: 'Categories',      icon: Tag,             to: '/categories',      indent: true },
  { label: 'Locations',       icon: MapPin,          to: '/locations',       indent: true },
  { label: 'IoT Monitoring',  section: true },
  { label: 'IoT Devices',     icon: Cpu,             to: '/iot-devices',     indent: true },
  { label: 'Sensors',         icon: Activity,        to: '/sensors',         indent: true },
  { label: 'Sensor Readings', icon: Gauge,           to: '/sensor-readings', indent: true },
  { label: 'Operations',      section: true },
  { label: 'Maintenance',     icon: Wrench,          to: '/maintenance' },
  { label: 'Incidents',       icon: Zap,             to: '/incidents' },
  { label: 'Alerts',          icon: AlertTriangle,   to: '/alerts' },
  { label: 'Technicians',     icon: Users,           to: '/technicians' },
  { label: 'Analytics',       section: true },
  { label: 'Reports',         icon: BarChart3,       to: '/reports' },
  { label: 'Settings',        icon: Settings,        to: '/settings' },
]

function NavItems({ collapsed }) {
  return (
    <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
      {navItems.map((item, idx) => {
        if (item.section) {
          if (collapsed) return <div key={idx} style={{ margin: '6px 4px', borderTop: '1px solid rgba(255,255,255,0.08)' }} />
          return null
        }

        return (
          <NavLink
            key={item.to}
            to={item.to}
            title={collapsed ? item.label : undefined}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: collapsed ? '10px 0' : '9px 12px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              borderRadius: 8,
              textDecoration: 'none',
              transition: 'background 0.15s',
              background: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
              cursor: 'pointer',
            })}
            onMouseEnter={e => { if (!e.currentTarget.dataset.active) e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
            onMouseLeave={e => { if (!e.currentTarget.dataset.active) e.currentTarget.style.background = 'transparent' }}
          >
            {({ isActive }) => (
              <>
                <item.icon
                  size={16}
                  strokeWidth={isActive ? 2 : 1.6}
                  style={{ flexShrink: 0, color: isActive ? '#fff' : 'rgba(255,255,255,0.55)' }}
                />
                {!collapsed && (
                  <span style={{
                    fontSize: 13.5,
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.75)',
                    lineHeight: 1,
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {item.label}
                  </span>
                )}
              </>
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const handleLogout = () => { logout(); navigate('/login') }

  const Inner = ({ onClose }) => (
    <div className="flex flex-col h-full">

      {/* Brand */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: collapsed ? 0 : 12,
        padding: collapsed ? '18px 0' : '16px 16px',
        justifyContent: collapsed ? 'center' : 'flex-start',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        flexShrink: 0,
      }}>
        <div style={{
          width: 32, height: 32,
          borderRadius: 8,
          overflow: 'hidden',
          flexShrink: 0,
          boxShadow: '0 0 0 1px rgba(255,255,255,0.15)',
        }}>
          <img src="/saltellogo.jpeg" alt="SALTEL" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        {!collapsed && (
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 16, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
              SALTEL
            </div>
            <div style={{ color: 'rgba(255,255,255,0.50)', fontSize: 11, lineHeight: 1.3, marginTop: 2, fontWeight: 400 }}>
              Innovation & Solutions
            </div>
          </div>
        )}

        {onClose ? (
          <button onClick={onClose} aria-label="Close"
            style={{ marginLeft: 'auto', padding: 6, borderRadius: 6, color: 'rgba(255,255,255,0.4)', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <X size={15} />
          </button>
        ) : (
          <button onClick={onToggle} aria-label="Toggle sidebar"
            style={{ marginLeft: collapsed ? 0 : 'auto', padding: 6, borderRadius: 6, color: 'rgba(255,255,255,0.4)', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Menu size={14} />
          </button>
        )}
      </div>

      <NavItems collapsed={collapsed} />

      {/* User footer */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '10px 10px 12px', flexShrink: 0 }}>
        {!collapsed && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '8px 10px', borderRadius: 8,
            background: 'rgba(255,255,255,0.06)',
            marginBottom: 4,
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: '#D9A441',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: 12, fontWeight: 700,
              flexShrink: 0, userSelect: 'none',
              boxShadow: '0 0 0 2px rgba(217,164,65,0.30)',
            }}>
              {user?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ color: '#fff', fontSize: 13, fontWeight: 600, lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.username}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.42)', fontSize: 10.5, lineHeight: 1.3, marginTop: 1, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>
                {user?.role}
              </div>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          aria-label="Sign out"
          style={{
            width: '100%', display: 'flex', alignItems: 'center',
            gap: 8, padding: collapsed ? '8px 0' : '7px 10px',
            justifyContent: collapsed ? 'center' : 'flex-start',
            borderRadius: 7, border: 'none', background: 'transparent',
            color: 'rgba(255,255,255,0.42)', fontSize: 13, cursor: 'pointer',
            transition: 'all 0.15s', fontWeight: 450,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.88)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.42)' }}
        >
          <LogOut size={14} strokeWidth={1.8} style={{ flexShrink: 0 }} />
          {!collapsed && <span>Sign out</span>}
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 transition-all duration-300 ease-in-out`}
        style={{
          width: collapsed ? 56 : 228,
          background: '#0E5E5E',
          boxShadow: '1px 0 0 0 rgba(0,0,0,0.06), 2px 0 8px 0 rgba(0,0,0,0.04)',
        }}
      >
        <Inner />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onMobileClose} />
          <aside className="relative flex flex-col shadow-2xl animate-slide-in" style={{ width: 228, background: '#0E5E5E' }}>
            <Inner onClose={onMobileClose} />
          </aside>
        </div>
      )}
    </>
  )
}
