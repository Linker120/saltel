import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod/v4'
import * as authApi from '../api/authApi'
import { useAuth } from '../context/AuthContext'

const REMEMBER_KEY = 'seims_remember_username'

const loginSchema = z.object({
  username:   z.string().min(1, 'Username is required'),
  password:   z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
})

const registerSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  username: z.string().min(3, 'At least 3 characters').regex(/^[a-zA-Z0-9_]+$/, 'Letters, numbers and _ only'),
  email:    z.email('Enter a valid work email'),
  password: z.string().min(6, 'Minimum 6 characters required'),
  role:     z.string().min(1, 'Please select a role'),
})

const ROLES = [
  { value: 'USER',       label: 'Operations Manager'   },
  { value: 'ADMIN',      label: 'System Administrator' },
  { value: 'TECHNICIAN', label: 'Technician'           },
]

/* ── Shared field styles ── */
const fieldWrap = { position: 'relative', display: 'flex', alignItems: 'center' }
const inputStyle = {
  width: '100%', height: 48,
  paddingLeft: 42, paddingRight: 16,
  border: '1px solid #E2E8F0',
  borderRadius: 10,
  background: '#FFFFFF',
  fontSize: 14, color: '#1C2B3A',
  outline: 'none',
  transition: 'border-color 0.15s, box-shadow 0.15s',
}
const iconStyle = {
  position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)',
  color: '#94A3B8', pointerEvents: 'none',
}
const labelStyle = {
  fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
  textTransform: 'uppercase', color: '#64748B', marginBottom: 6, display: 'block',
}
const errStyle = { fontSize: 11.5, color: '#EF4444', marginTop: 4 }

export default function Login() {
  const [view, setView]               = useState('login')
  const [showPw, setShowPw]           = useState(false)
  const [showRegPw, setShowRegPw]     = useState(false)
  const [apiError, setApiError]       = useState('')
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotSent, setForgotSent]   = useState(false)
  const { login } = useAuth()
  const navigate  = useNavigate()

  const lf = useForm({ resolver: zodResolver(loginSchema),    defaultValues: { rememberMe: false } })
  const rf = useForm({ resolver: zodResolver(registerSchema), defaultValues: { role: '' } })

  useEffect(() => {
    const saved = localStorage.getItem(REMEMBER_KEY)
    if (saved) { lf.setValue('username', saved); lf.setValue('rememberMe', true) }
  }, [])

  const switchView = (v) => { setApiError(''); setView(v) }

  const onLogin = async (data) => {
    setApiError('')
    try {
      const res = await authApi.login({ username: data.username, password: data.password })
      if (data.rememberMe) localStorage.setItem(REMEMBER_KEY, data.username)
      else localStorage.removeItem(REMEMBER_KEY)
      login(res.data)
      navigate('/dashboard')
    } catch (err) {
      setApiError(err.response?.data?.message || err.response?.data?.error || 'Invalid credentials. Please try again.')
    }
  }

  const onRegister = async (formData) => {
    setApiError('')
    try {
      const res = await authApi.register({
        username: formData.username,
        email:    formData.email,
        password: formData.password,
        role:     formData.role,
      })
      login(res.data)
      navigate('/dashboard')
    } catch (err) {
      const errData = err.response?.data
      if (errData?.fields) setApiError(Object.values(errData.fields).join(', '))
      else setApiError(errData?.message || errData?.error || `Registration failed (${err.response?.status ?? 'network error'}).`)
    }
  }

  /* ── Card glass style ── */
  const card = {
    background: 'rgba(240,244,248,0.82)',
    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)',
    borderRadius: 20,
    border: '1px solid rgba(255,255,255,0.45)',
    boxShadow: '0 24px 64px rgba(0,0,0,0.28)',
    padding: '40px 36px',
    width: '100%',
    maxWidth: 420,
  }

  const FocusInput = ({ icon: Icon, type, placeholder, error, rightEl, ...props }) => (
    <div style={fieldWrap}>
      <Icon size={15} style={iconStyle} />
      <input
        type={type} placeholder={placeholder}
        style={{ ...inputStyle, paddingRight: rightEl ? 44 : 16, borderColor: error ? '#EF4444' : '#E2E8F0' }}
        onFocus={e  => { e.target.style.borderColor = '#0E5E5E'; e.target.style.boxShadow = '0 0 0 3px rgba(14,94,94,0.10)' }}
        onBlur={e   => { e.target.style.borderColor = error ? '#EF4444' : '#E2E8F0'; e.target.style.boxShadow = 'none' }}
        {...props}
      />
      {rightEl}
    </div>
  )

  const SubmitBtn = ({ loading, label, loadingLabel }) => (
    <button type="submit" disabled={loading} style={{
      width: '100%', height: 48,
      background: loading ? '#5a9e9e' : '#0E5E5E',
      color: '#fff', border: 'none', borderRadius: 10,
      fontSize: 15, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      transition: 'background 0.15s', letterSpacing: '0.01em',
    }}
      onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#0b4e4e' }}
      onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#0E5E5E' }}
    >
      {loading ? (
        <><svg style={{ animation: 'spin 1s linear infinite', width: 16, height: 16 }} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity=".25" />
          <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" opacity=".75" />
        </svg>{loadingLabel}</>
      ) : <>{label} →</>}
    </button>
  )

  /* ── Sign In ── */
  const SignIn = () => (
    <>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#1C2B3A', margin: 0 }}>Sign In</h2>
        <p style={{ fontSize: 13, color: '#64748B', marginTop: 6 }}>Access your SALTEL SEIMS workspace</p>
      </div>

      <form onSubmit={lf.handleSubmit(onLogin)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={labelStyle}>Username or Email</label>
          <FocusInput icon={Mail} type="text" placeholder="Enter your username"
            error={lf.formState.errors.username}
            {...lf.register('username')} />
          {lf.formState.errors.username && <p style={errStyle}>{lf.formState.errors.username.message}</p>}
        </div>

        <div>
          <label style={labelStyle}>Password</label>
          <FocusInput icon={Lock} type={showPw ? 'text' : 'password'} placeholder="Enter your password"
            error={lf.formState.errors.password}
            rightEl={
              <button type="button" onClick={() => setShowPw(p => !p)}
                style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', display: 'flex', alignItems: 'center' }}>
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            }
            {...lf.register('password')} />
          {lf.formState.errors.password && <p style={errStyle}>{lf.formState.errors.password.message}</p>}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer' }}>
            <input type="checkbox" {...lf.register('rememberMe')}
              style={{ width: 14, height: 14, accentColor: '#0E5E5E', cursor: 'pointer' }} />
            <span style={{ fontSize: 12.5, color: '#64748B' }}>Remember me</span>
          </label>
          <button type="button" onClick={() => { switchView('forgot'); setForgotSent(false); setForgotEmail('') }}
            style={{ fontSize: 12.5, color: '#0E5E5E', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
            Forgot password?
          </button>
        </div>

        {apiError && (
          <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: '10px 14px', fontSize: 12.5, color: '#DC2626' }}>
            {apiError}
          </div>
        )}

        <SubmitBtn loading={lf.formState.isSubmitting} label="Sign In" loadingLabel="Signing in…" />
      </form>

      <p style={{ textAlign: 'center', fontSize: 13, color: '#64748B', marginTop: 20 }}>
        New here?{' '}
        <button onClick={() => switchView('register')}
          style={{ color: '#0E5E5E', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', fontSize: 13 }}>
          Create an account
        </button>
      </p>
    </>
  )

  /* ── Register ── */
  const Register = () => (
    <>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: '#1C2B3A', margin: 0 }}>Create Account</h2>
        <p style={{ fontSize: 13, color: '#64748B', marginTop: 6 }}>Join your team on SALTEL SEIMS</p>
      </div>

      <form onSubmit={rf.handleSubmit(onRegister)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {[
          { label: 'Full Name',    field: 'fullName', type: 'text',     placeholder: 'e.g. Aline K.' },
          { label: 'Username',     field: 'username', type: 'text',     placeholder: 'e.g. aline_k'  },
          { label: 'Work Email',   field: 'email',    type: 'email',    placeholder: 'you@saltel.rw'  },
          { label: 'Password',     field: 'password', type: showRegPw ? 'text' : 'password', placeholder: 'Min 6 characters' },
        ].map(({ label, field, type, placeholder }) => (
          <div key={field}>
            <label style={labelStyle}>{label}</label>
            <div style={fieldWrap}>
              <input type={type} placeholder={placeholder}
                style={{ ...inputStyle, borderColor: rf.formState.errors[field] ? '#EF4444' : 'rgba(255,255,255,0.25)' }}
                onFocus={e => { e.target.style.borderColor = '#0E5E5E'; e.target.style.boxShadow = '0 0 0 3px rgba(14,94,94,0.10)' }}
                onBlur={e  => { e.target.style.borderColor = rf.formState.errors[field] ? '#EF4444' : '#E2E8F0'; e.target.style.boxShadow = 'none' }}
                {...rf.register(field)} />
              {field === 'password' && (
                <button type="button" onClick={() => setShowRegPw(p => !p)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', display: 'flex' }}>
                  {showRegPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              )}
            </div>
            {rf.formState.errors[field] && <p style={errStyle}>{rf.formState.errors[field].message}</p>}
          </div>
        ))}

        <div>
          <label style={labelStyle}>Role</label>
          <select {...rf.register('role')} defaultValue=""
            style={{ ...inputStyle, paddingLeft: 14, appearance: 'none', cursor: 'pointer', borderColor: rf.formState.errors.role ? '#EF4444' : '#E2E8F0' }}>
            <option value="" disabled>Select your role</option>
            {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
          {rf.formState.errors.role && <p style={errStyle}>{rf.formState.errors.role.message}</p>}
        </div>

        {apiError && (
          <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: '10px 14px', fontSize: 12.5, color: '#DC2626' }}>
            {apiError}
          </div>
        )}

        <SubmitBtn loading={rf.formState.isSubmitting} label="Create Account" loadingLabel="Creating…" />
      </form>

      <p style={{ textAlign: 'center', fontSize: 13, color: '#64748B', marginTop: 18 }}>
        Already have an account?{' '}
        <button onClick={() => switchView('login')}
          style={{ color: '#0E5E5E', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', fontSize: 13 }}>
          Sign in
        </button>
      </p>
    </>
  )

  /* ── Forgot Password ── */
  const Forgot = () => (
    <>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: '#1C2B3A', margin: 0 }}>Reset Password</h2>
        <p style={{ fontSize: 13, color: '#64748B', marginTop: 6 }}>We'll send a secure link to your email</p>
      </div>

      {!forgotSent ? (
        <form onSubmit={e => { e.preventDefault(); if (forgotEmail.trim()) setForgotSent(true) }}
          style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={labelStyle}>Email Address</label>
            <div style={fieldWrap}>
              <Mail size={15} style={iconStyle} />
              <input type="email" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)}
                placeholder="you@saltel.rw" required style={inputStyle}
                onFocus={e => { e.target.style.borderColor = '#0E5E5E'; e.target.style.boxShadow = '0 0 0 3px rgba(14,94,94,0.10)' }}
                onBlur={e  => { e.target.style.borderColor = 'rgba(255,255,255,0.25)'; e.target.style.boxShadow = 'none' }} />
            </div>
          </div>
          <button type="submit" style={{ width: '100%', height: 48, background: '#0E5E5E', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>
            Send Reset Link
          </button>
        </form>
      ) : (
        <div style={{ textAlign: 'center', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12, padding: '28px 20px' }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>✉️</div>
          <p style={{ fontWeight: 700, color: '#1C2B3A', fontSize: 14 }}>Check your inbox</p>
          <p style={{ fontSize: 12.5, color: '#64748B', marginTop: 6 }}>Reset link sent to <strong>{forgotEmail}</strong></p>
        </div>
      )}

      <p style={{ textAlign: 'center', fontSize: 13, color: '#64748B', marginTop: 20 }}>
        <button onClick={() => switchView('login')}
          style={{ color: '#0E5E5E', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', fontSize: 13 }}>
          ← Back to Sign In
        </button>
      </p>
    </>
  )

  return (
    <div style={{ minHeight: '100vh', width: '100%', display: 'flex' }}>

      {/* Left half — background image + brand */}
      <div style={{
        width: '50%',
        flexShrink: 0,
        backgroundImage: 'url(/saltel_bg_login.png)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh',
      }}>
        {/* Dark overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,30,40,0.58)' }} />
        {/* Brand */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 110, height: 110, borderRadius: '50%', overflow: 'hidden', border: '3px solid rgba(255,255,255,0.35)', boxShadow: '0 8px 32px rgba(0,0,0,0.35)' }}>
            <img src="/saltellogo.jpeg" alt="SALTEL" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ color: '#fff', fontWeight: 800, fontSize: 24, letterSpacing: '-0.01em', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>SALTEL</div>
            <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, marginTop: 4, fontStyle: 'italic' }}>Innovation & Solutions</div>
          </div>
        </div>
        {/* Footer */}
        <div style={{ position: 'absolute', bottom: 20, left: 0, right: 0, textAlign: 'center', fontSize: 11.5, color: 'rgba(255,255,255,0.35)', zIndex: 1 }}>
          © 2026 SALTEL Innovation & Solutions
        </div>
      </div>

      {/* Right half — white form panel */}
      <div style={{
        width: '50%',
        flexShrink: 0,
        background: '#FFFFFF',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 40px',
        minHeight: '100vh',
      }}>
        <div style={{ width: '100%', maxWidth: 380 }}>
          {view === 'login'    && <SignIn />}
          {view === 'register' && <Register />}
          {view === 'forgot'   && <Forgot />}
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
