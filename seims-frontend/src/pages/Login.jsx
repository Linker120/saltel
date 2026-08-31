import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Shield, Zap, Wrench, Activity } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod/v4'
import * as authApi from '../api/authApi'
import { useAuth } from '../context/AuthContext'

const REMEMBER_KEY = 'seims_remember_username'

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
})

const registerSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  username: z.string().min(3, 'At least 3 characters').regex(/^[a-zA-Z0-9_]+$/, 'Letters, numbers and _ only'),
  email: z.email('Enter a valid work email'),
  password: z.string().min(6, 'Minimum 6 characters required'),
  role: z.string().min(1, 'Please select a role'),
})

const ROLES = [
  { value: 'USER',       label: 'Operations Manager'    },
  { value: 'ADMIN',      label: 'System Administrator'  },
  { value: 'TECHNICIAN', label: 'Technician'            },
]

function FieldLabel({ children }) {
  return (
    <label className="block text-[11.5px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
      {children}
    </label>
  )
}

function FieldInput({ error, className = '', ...props }) {
  return (
    <input
      {...props}
      className={`w-full h-[42px] px-3.5 rounded-lg border text-[13px] text-slate-800 placeholder:text-slate-300 bg-white
        focus:outline-none focus:ring-2 transition-all
        ${error
          ? 'border-red-300 focus:ring-red-100 focus:border-red-400'
          : 'border-slate-200 hover:border-slate-300 focus:ring-[#0E5E5E]/20 focus:border-[#0E5E5E]'
        } ${className}`}
    />
  )
}

function FieldSelect({ error, children, ...props }) {
  return (
    <select
      {...props}
      className={`w-full h-[42px] px-3.5 rounded-lg border text-[13px] text-slate-800 bg-white
        focus:outline-none focus:ring-2 transition-all appearance-none cursor-pointer
        ${error
          ? 'border-red-300 focus:ring-red-100 focus:border-red-400'
          : 'border-slate-200 hover:border-slate-300 focus:ring-[#0E5E5E]/20 focus:border-[#0E5E5E]'
        }`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 12px center',
      }}
    >
      {children}
    </select>
  )
}

function FieldError({ message }) {
  return message ? <p className="mt-1 text-[11.5px] text-red-500 flex items-center gap-1"><span>⚠</span>{message}</p> : null
}

function ErrorBox({ message }) {
  return (
    <div className="flex items-start gap-2.5 bg-red-50 border border-red-100 rounded-lg px-3.5 py-3">
      <span className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-[10px] shrink-0 mt-0.5">✕</span>
      <p className="text-[12.5px] text-red-600 leading-snug">{message}</p>
    </div>
  )
}

function PrimaryButton({ loading, label, loadingLabel }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full h-[44px] bg-[#0E5E5E] hover:bg-[#0b4e4e] active:bg-[#093e3e] text-white rounded-lg font-semibold text-[13.5px] tracking-wide transition-all shadow-sm hover:shadow disabled:opacity-55 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {loadingLabel}
        </>
      ) : label}
    </button>
  )
}

/* ── Brand panel features ── */
const features = [
  { icon: Activity, text: 'Real-time equipment health monitoring' },
  { icon: Zap,      text: 'IoT device & sensor management'        },
  { icon: Wrench,   text: 'Maintenance scheduling & tracking'     },
  { icon: Shield,   text: 'Incident & alert management'           },
]

export default function Login() {
  const [view, setView]           = useState('login')
  const [showPw, setShowPw]       = useState(false)
  const [showRegPw, setShowRegPw] = useState(false)
  const [apiError, setApiError]   = useState('')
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
        email: formData.email,
        password: formData.password,
        role: formData.role,
      })
      login(res.data)
      navigate('/dashboard')
    } catch (err) {
      const errData = err.response?.data
      if (errData?.fields) {
        setApiError(Object.values(errData.fields).join(', '))
      } else {
        setApiError(errData?.message || errData?.error || `Registration failed (${err.response?.status ?? 'network error'}). Please try again.`)
      }
    }
  }

  /* ── Sign In form ── */
  const SignIn = () => (
    <>
      <div className="mb-6">
        <h2 className="text-[20px] font-bold text-slate-800 leading-tight">Welcome back</h2>
        <p className="text-[13px] text-slate-400 mt-1">Sign in to your SEIMS workspace</p>
      </div>

      <form onSubmit={lf.handleSubmit(onLogin)} noValidate className="space-y-4">
        <div>
          <FieldLabel>Username or email</FieldLabel>
          <FieldInput
            {...lf.register('username')}
            type="text"
            placeholder="Enter your username"
            autoComplete="username"
            error={lf.formState.errors.username}
          />
          <FieldError message={lf.formState.errors.username?.message} />
        </div>

        <div>
          <FieldLabel>Password</FieldLabel>
          <div className="relative">
            <FieldInput
              {...lf.register('password')}
              type={showPw ? 'text' : 'password'}
              placeholder="Enter your password"
              autoComplete="current-password"
              error={lf.formState.errors.password}
              className="pr-10"
            />
            <button type="button" onClick={() => setShowPw(p => !p)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
              {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          <FieldError message={lf.formState.errors.password?.message} />
        </div>

        <div className="flex items-center justify-between pt-0.5">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              {...lf.register('rememberMe')}
              type="checkbox"
              className="w-[14px] h-[14px] rounded border-slate-300 accent-[#0E5E5E] cursor-pointer"
            />
            <span className="text-[12.5px] text-slate-500 group-hover:text-slate-700 transition-colors select-none">
              Remember me
            </span>
          </label>
          <button type="button" onClick={() => { switchView('forgot'); setForgotSent(false); setForgotEmail('') }}
            className="text-[12.5px] text-[#0E5E5E] hover:text-[#0b4e4e] font-semibold hover:underline transition-colors">
            Forgot password?
          </button>
        </div>

        {apiError && <ErrorBox message={apiError} />}

        <div className="pt-1">
          <PrimaryButton loading={lf.formState.isSubmitting} label="Sign in" loadingLabel="Signing in…" />
        </div>
      </form>

      <p className="text-center text-[12.5px] text-slate-400 mt-5">
        Don't have an account?{' '}
        <button onClick={() => switchView('register')}
          className="text-[#0E5E5E] font-semibold hover:underline transition-colors">
          Create one
        </button>
      </p>
    </>
  )

  /* ── Register form ── */
  const Register = () => (
    <>
      <div className="mb-6">
        <h2 className="text-[20px] font-bold text-slate-800 leading-tight">Create an account</h2>
        <p className="text-[13px] text-slate-400 mt-1">Join your team on SEIMS</p>
      </div>

      <form onSubmit={rf.handleSubmit(onRegister)} noValidate className="space-y-4">
        <div>
          <FieldLabel>Full name</FieldLabel>
          <FieldInput {...rf.register('fullName')} type="text" placeholder="e.g. Aline K." error={rf.formState.errors.fullName} />
          <FieldError message={rf.formState.errors.fullName?.message} />
        </div>
        <div>
          <FieldLabel>Username</FieldLabel>
          <FieldInput {...rf.register('username')} type="text" placeholder="e.g. aline_k" autoComplete="username" error={rf.formState.errors.username} />
          <FieldError message={rf.formState.errors.username?.message} />
        </div>
        <div>
          <FieldLabel>Work email</FieldLabel>
          <FieldInput {...rf.register('email')} type="email" placeholder="you@santech.rw" autoComplete="email" error={rf.formState.errors.email} />
          <FieldError message={rf.formState.errors.email?.message} />
        </div>
        <div>
          <FieldLabel>Password</FieldLabel>
          <div className="relative">
            <FieldInput {...rf.register('password')} type={showRegPw ? 'text' : 'password'} placeholder="At least 6 characters" error={rf.formState.errors.password} className="pr-10" />
            <button type="button" onClick={() => setShowRegPw(p => !p)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
              {showRegPw ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          <FieldError message={rf.formState.errors.password?.message} />
        </div>
        <div>
          <FieldLabel>Role</FieldLabel>
          <FieldSelect {...rf.register('role')} error={rf.formState.errors.role} defaultValue="">
            <option value="" disabled>Select your role</option>
            {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
          </FieldSelect>
          <FieldError message={rf.formState.errors.role?.message} />
        </div>

        {apiError && <ErrorBox message={apiError} />}

        <div className="pt-1">
          <PrimaryButton loading={rf.formState.isSubmitting} label="Create account" loadingLabel="Creating…" />
        </div>
      </form>

      <p className="text-center text-[12.5px] text-slate-400 mt-5">
        Already have an account?{' '}
        <button onClick={() => switchView('login')}
          className="text-[#0E5E5E] font-semibold hover:underline transition-colors">
          Sign in
        </button>
      </p>
    </>
  )

  /* ── Forgot Password ── */
  const Forgot = () => (
    <>
      <div className="mb-6">
        <h2 className="text-[20px] font-bold text-slate-800 leading-tight">Reset password</h2>
        <p className="text-[13px] text-slate-400 mt-1">We'll send a secure link to your email</p>
      </div>

      {!forgotSent ? (
        <form onSubmit={(e) => { e.preventDefault(); if (forgotEmail.trim()) setForgotSent(true) }} className="space-y-4">
          <div>
            <FieldLabel>Email address</FieldLabel>
            <FieldInput type="email" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} placeholder="you@santech.rw" required />
          </div>
          <div className="pt-1">
            <button type="submit"
              className="w-full h-[44px] bg-[#0E5E5E] hover:bg-[#0b4e4e] text-white rounded-lg font-semibold text-[13.5px] tracking-wide transition-all shadow-sm">
              Send reset link
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-5 py-6 text-center space-y-2">
          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-2xl">✉️</span>
          </div>
          <p className="font-semibold text-slate-800 text-[13.5px]">Check your inbox</p>
          <p className="text-[12.5px] text-slate-500">
            Reset link sent to <span className="font-semibold text-slate-700">{forgotEmail}</span>
          </p>
        </div>
      )}

      <p className="text-center text-[12.5px] text-slate-400 mt-5">
        <button onClick={() => switchView('login')}
          className="text-[#0E5E5E] font-semibold hover:underline transition-colors">
          ← Back to Sign in
        </button>
      </p>
    </>
  )

  /* ── Page layout ── */
  return (
    <div className="min-h-screen flex bg-white">

      {/* Left brand panel */}
      <div className="hidden lg:flex flex-col justify-between w-[420px] xl:w-[480px] bg-[#0E5E5E] p-10 shrink-0 relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />

        {/* Top: logo + brand */}
        <div className="relative">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-white/20 shadow-lg shrink-0">
              <img src="/saltellogo.jpeg" alt="SALTEL" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-white font-bold text-[16px] leading-tight tracking-tight">SALTEL</div>
              <div className="text-white/40 text-[11px] leading-tight">Innovation & Solutions</div>
            </div>
          </div>

          <h1 className="text-[28px] font-bold text-white leading-tight mb-3">
            Smart Equipment &<br />IoT Maintenance
          </h1>
          <p className="text-white/50 text-[13.5px] leading-relaxed">
            Enterprise-grade platform for managing ICT equipment, IoT devices, maintenance schedules and operational incidents.
          </p>
        </div>

        {/* Middle: feature list */}
        <div className="relative space-y-3">
          {features.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <Icon size={14} strokeWidth={1.8} className="text-white/70" />
              </div>
              <span className="text-[13px] text-white/60">{text}</span>
            </div>
          ))}
        </div>

        {/* Bottom: footer */}
        <div className="relative">
          <p className="text-[11px] text-white/25 tracking-wide">© 2026 SALTEL Innovation & Solutions</p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-50/50">
        <div className="w-full max-w-[400px]">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl overflow-hidden ring-1 ring-slate-200 shrink-0">
              <img src="/saltellogo.jpeg" alt="SALTEL" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-bold text-slate-800 text-[15px] leading-tight">SALTEL</div>
              <div className="text-slate-400 text-[11px]">Innovation & Solutions</div>
            </div>
          </div>

          {/* Form card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
            {view === 'login'    && <SignIn />}
            {view === 'register' && <Register />}
            {view === 'forgot'   && <Forgot />}
          </div>
        </div>
      </div>
    </div>
  )
}
