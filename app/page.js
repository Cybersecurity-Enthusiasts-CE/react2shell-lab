'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    router.push('/dashboard')
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div className="logo-icon">N</div>
          <div className="logo-text" style={{fontSize:17}}>Nexa<span style={{color:'var(--accent)'}}>Flow</span></div>
        </div>

        <div className="login-title">Welcome back</div>
        <div className="login-subtitle">Sign in to your workspace</div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <div className="input-group">
              <label className="input-label">Email address</label>
              <input
                className="input"
                type="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="input-group">
              <div style={{display:'flex',justifyContent:'space-between'}}>
                <label className="input-label">Password</label>
                <a href="#" style={{fontSize:12}}>Forgot password?</a>
              </div>
              <input
                className="input"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({...form, password: e.target.value})}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
            style={{marginTop:8, justifyContent:'center', padding:'10px'}}
            disabled={loading}
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <hr className="divider" />

        <div style={{fontSize:12, color:'var(--text2)', textAlign:'center'}}>
          Don't have an account? <a href="#">Request access</a>
        </div>

        <div style={{
          marginTop: 24,
          padding: '10px 14px',
          background: 'rgba(47,129,247,0.08)',
          border: '1px solid rgba(47,129,247,0.2)',
          borderRadius: 6,
          fontSize: 12,
          color: 'var(--text2)'
        }}>
          <strong style={{color:'var(--accent2)'}}>Demo credentials</strong><br/>
          Email: <code>admin@nexaflow.io</code><br/>
          Password: <code>admin123</code>
        </div>
      </div>
    </div>
  )
}
