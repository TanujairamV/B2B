import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Factory,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react'
import { CATEGORIES } from '../data'
import type { Role } from '../data'
import { useApp } from '../context'
import { BrandLogo, PageMotion } from '../components/UI'

export default function Auth() {
  const { state, signInAs } = useApp()
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>(state.role)
  const [mode, setMode] = useState<'register' | 'login'>('register')
  const [businessName, setBusinessName] = useState('Tiruppur Knitwear Exports')
  const [location, setLocation] = useState('Coimbatore, Tamil Nadu')
  const [category, setCategory] = useState(CATEGORIES[0].name)
  const [phone, setPhone] = useState('+91 98422 55109')
  const [password, setPassword] = useState('demo1234')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    signInAs(role, businessName)
    if (role === 'buyer') navigate('/buyer')
    else if (role === 'supplier') navigate('/supplier/materials')
    else navigate('/admin')
  }

  return (
    <PageMotion>
      <div className="app-page" style={{ justifyContent: 'space-between' }}>
        <div className="container" style={{ paddingTop: 24 }}>
          <header className="between">
            <BrandLogo />
            <Link to="/" className="btn btn-secondary btn-sm">
              <ArrowLeft size={16} /> Back to home
            </Link>
          </header>
        </div>

        <main className="container" style={{ maxWidth: 600, paddingTop: 32, paddingBottom: 40 }}>
          <section className="card card-lg stack-lg">
            <div className="stack-sm" style={{ textAlign: 'center' }}>
              <h1 className="headline-lg">
                {mode === 'register' ? 'Join B2B Marketplace' : 'Sign in to B2B'}
              </h1>
              <p className="muted">
                Create your verified business account or sign in to continue.
              </p>
            </div>

            <div className="tabs" style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <button
                type="button"
                className={`tab-btn ${role === 'buyer' ? 'active' : ''}`}
                style={{ justifyContent: 'center' }}
                onClick={() => {
                  setRole('buyer')
                  setBusinessName('Tiruppur Knitwear Exports')
                }}
              >
                <ShoppingBag size={15} /> Buyer
              </button>
              <button
                type="button"
                className={`tab-btn ${role === 'supplier' ? 'active' : ''}`}
                style={{ justifyContent: 'center' }}
                onClick={() => {
                  setRole('supplier')
                  setBusinessName('Kovai Textile Mills')
                }}
              >
                <Factory size={15} /> Supplier
              </button>
              <button
                type="button"
                className={`tab-btn ${role === 'admin' ? 'active' : ''}`}
                style={{ justifyContent: 'center' }}
                onClick={() => {
                  setRole('admin')
                  setBusinessName('B2B Trust & Safety')
                }}
              >
                <ShieldCheck size={15} /> Admin
              </button>
            </div>

            <form className="stack" onSubmit={handleSubmit}>
              {mode === 'register' && role !== 'admin' && (
                <>
                  <label className="field">
                    <span className="field-label">Business name</span>
                    <div className="input-wrap">
                      <span className="input-icon">
                        <Building2 size={17} />
                      </span>
                      <input
                        className="input"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Tiruppur Knitwear Exports"
                        required
                      />
                    </div>
                  </label>

                  <div className="grid grid-2" style={{ gap: 12 }}>
                    <label className="field">
                      <span className="field-label">Location</span>
                      <div className="input-wrap">
                        <span className="input-icon">
                          <MapPin size={17} />
                        </span>
                        <input
                          className="input"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="Coimbatore, Tamil Nadu"
                          required
                        />
                      </div>
                    </label>
                    <label className="field">
                      <span className="field-label">Category</span>
                      <select
                        className="select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </>
              )}

              <label className="field">
                <span className="field-label">Phone</span>
                <div className="input-wrap">
                  <span className="input-icon">
                    <Phone size={17} />
                  </span>
                  <input
                    className="input"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98422 55109"
                    required
                  />
                </div>
              </label>

              <label className="field">
                <span className="field-label">Password</span>
                <div className="input-wrap">
                  <span className="input-icon">
                    <Lock size={17} />
                  </span>
                  <input
                    className="input"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </label>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                Continue to B2B <ArrowRight size={17} />
              </button>
            </form>

            <div className="between" style={{ justifyContent: 'center' }}>
              <span className="small muted">
                {mode === 'register' ? 'Already have an account?' : 'New to B2B?'}
              </span>
              <button
                type="button"
                onClick={() => setMode(mode === 'register' ? 'login' : 'register')}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--primary)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: 14,
                }}
              >
                {mode === 'register' ? 'Login' : 'Create account'}
              </button>
            </div>
          </section>
        </main>

        <footer className="container" style={{ textAlign: 'center', paddingBottom: 20 }}>
          <p className="small muted">B2B: Connecting small businesses directly to suppliers.</p>
        </footer>
      </div>
    </PageMotion>
  )
}
