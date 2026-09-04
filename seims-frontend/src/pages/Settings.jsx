import { useState } from 'react'
import { useToast } from '../components/ui/Toast'
import { useAuth } from '../context/AuthContext'

const inputStyle = {
  width: '100%',
  border: '1px solid #E2E8F0',
  borderRadius: 8,
  padding: '10px 14px',
  fontSize: 13,
  color: '#1C2B3A',
  outline: 'none',
  background: '#fff',
  transition: 'border-color 0.15s',
}

const labelStyle = {
  fontSize: 12,
  color: '#64748B',
  marginBottom: 6,
  display: 'block',
}

const cardStyle = {
  background: '#fff',
  borderRadius: 12,
  border: '1px solid #E2E8F0',
  padding: '20px 24px',
  flex: 1,
}

const cardTitleStyle = {
  fontSize: 14,
  fontWeight: 600,
  color: '#1C2B3A',
  marginBottom: 20,
}

const btnStyle = {
  background: '#0E5E5E',
  color: '#fff',
  border: 'none',
  borderRadius: 12,
  padding: '10px 20px',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  marginTop: 8,
  boxShadow: '0 1px 3px 0 rgba(14,94,94,0.25)',
  transition: 'background 0.15s, box-shadow 0.15s',
}

export default function Settings() {
  const { user } = useAuth()
  const toast    = useToast()

  const [thresholds, setThresholds] = useState({ tempWarn: 35, tempCrit: 40, battWarn: 30, offline: 10 })
  const [profile, setProfile]       = useState({ name: user?.username || '', email: user?.email || '' })

  const saveThresholds = () => toast('Alert thresholds saved.', 'success')
  const saveProfile    = () => toast('Profile saved.', 'success')

  const Field = ({ label, value, onChange, type = 'text' }) => (
    <div style={{ marginBottom: 16 }}>
      <label style={labelStyle}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        style={inputStyle}
        onFocus={e => e.target.style.borderColor = '#0E5E5E'}
        onBlur={e => e.target.style.borderColor = '#E2E8F0'}
      />
    </div>
  )

  return (
    <div className="page-content">
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1C2B3A', margin: 0 }}>Settings</h2>
        <p style={{ fontSize: 13, color: '#64748B', marginTop: 4 }}>Profile, security, and alert thresholds</p>
      </div>

      <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>

        {/* Alert thresholds */}
        <div style={cardStyle}>
          <div style={cardTitleStyle}>Alert thresholds</div>
          <Field label="Temperature warning (°C)" type="number" value={thresholds.tempWarn}
            onChange={v => setThresholds(p => ({ ...p, tempWarn: v }))} />
          <Field label="Temperature critical (°C)" type="number" value={thresholds.tempCrit}
            onChange={v => setThresholds(p => ({ ...p, tempCrit: v }))} />
          <Field label="Battery warning (%)" type="number" value={thresholds.battWarn}
            onChange={v => setThresholds(p => ({ ...p, battWarn: v }))} />
          <Field label="Offline after (minutes)" type="number" value={thresholds.offline}
            onChange={v => setThresholds(p => ({ ...p, offline: v }))} />
          <button style={btnStyle} onClick={saveThresholds}>Save thresholds</button>
        </div>

        {/* Profile */}
        <div style={{ ...cardStyle, maxWidth: 360 }}>
          <div style={cardTitleStyle}>Profile</div>
          <Field label="Name" value={profile.name}
            onChange={v => setProfile(p => ({ ...p, name: v }))} />
          <Field label="Email" type="email" value={profile.email}
            onChange={v => setProfile(p => ({ ...p, email: v }))} />
          <button style={btnStyle} onClick={saveProfile}>Save profile</button>
        </div>

      </div>
    </div>
  )
}
