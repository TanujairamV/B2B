import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  Bell,
  Boxes,
  CheckCircle2,
  Factory,
  Inbox,
  LogOut,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Store,
  X,
} from 'lucide-react'
import { FALLBACK_IMAGE } from '../data'
import type { Role } from '../data'
import { useApp } from '../context'

export function SafeImage({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  return (
    <img
      src={failed || !src ? FALLBACK_IMAGE : src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export function BrandLogo({ subtitle }: { subtitle?: string }) {
  return (
    <Link to="/" className="brand">
      <span className="brand-mark">B</span>
      <span>
        <span className="brand-text" style={{ display: 'block', lineHeight: 1.05 }}>
          B2B
        </span>
        {subtitle && (
          <span className="xs muted" style={{ fontWeight: 600 }}>
            {subtitle}
          </span>
        )}
      </span>
    </Link>
  )
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="card empty-state">
      <div
        className="icon-tile"
        style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}
      >
        <Boxes size={22} />
      </div>
      <h3 className="title-md">{title}</h3>
      <p className="small muted" style={{ maxWidth: 420 }}>
        {description}
      </p>
      {action}
    </div>
  )
}

export function PageMotion({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
      style={{ display: 'contents' }}
    >
      {children}
    </motion.div>
  )
}

export function DemoBar() {
  const { state, setRole, resetDemo } = useApp()
  const navigate = useNavigate()

  const switchRole = (role: Role) => {
    setRole(role)
    if (role === 'buyer') navigate('/buyer')
    if (role === 'supplier') navigate('/supplier/requests')
    if (role === 'admin') navigate('/admin')
  }

  return (
    <div className="demo-bar" role="region" aria-label="Demo controls">
      <span className="demo-bar-label">Demo Role</span>
      <button
        type="button"
        className={`demo-role ${state.role === 'buyer' ? 'active' : ''}`}
        onClick={() => switchRole('buyer')}
      >
        <ShoppingBag size={14} /> Buyer
      </button>
      <button
        type="button"
        className={`demo-role ${state.role === 'supplier' ? 'active' : ''}`}
        onClick={() => switchRole('supplier')}
      >
        <Factory size={14} /> Supplier
      </button>
      <button
        type="button"
        className={`demo-role ${state.role === 'admin' ? 'active' : ''}`}
        onClick={() => switchRole('admin')}
      >
        <ShieldCheck size={14} /> Admin
      </button>
      <button
        type="button"
        className="btn btn-secondary btn-sm"
        onClick={resetDemo}
        title="Reset demo data"
      >
        <RotateCcw size={13} /> Reset demo
      </button>
    </div>
  )
}

export function ToastContainer() {
  const { toasts, dismissToast } = useApp()
  return (
    <div className="toast-stack" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 24, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className={`toast ${
              t.tone === 'amber'
                ? 'toast-amber'
                : t.tone === 'error'
                  ? 'toast-error'
                  : ''
            }`}
          >
            {t.tone === 'emerald' ? (
              <CheckCircle2 size={18} color="#0E9F6E" />
            ) : (
              <AlertTriangle size={18} color={t.tone === 'error' ? '#BA1A1A' : '#B45309'} />
            )}
            <span style={{ flex: 1 }}>{t.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              style={{
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                color: 'var(--ink-2)',
                display: 'flex',
              }}
              aria-label="Close notification"
            >
              <X size={15} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export function BuyerShell({ children }: { children: ReactNode }) {
  const { state } = useApp()
  const pendingQuotes = state.quotations.filter((q) => q.status === 'pending').length

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `nav-pill ${isActive ? 'active' : ''}`

  return (
    <div className="app-page">
      <div className="topbar-wrap">
        <div className="container">
          <header className="topbar">
            <BrandLogo />
            <nav className="nav-pills" aria-label="Buyer navigation">
              <NavLink to="/buyer" className={navClass}>
                Home
              </NavLink>
              <NavLink to="/materials" className={navClass}>
                Materials
              </NavLink>
              <NavLink to="/compare" className={navClass}>
                Compare
              </NavLink>
              <NavLink to="/orders" className={navClass}>
                Orders
                {pendingQuotes > 0 && (
                  <span className="badge badge-count tabular">{pendingQuotes}</span>
                )}
              </NavLink>
              <NavLink to="/group-buy" className={navClass}>
                Group Buy
              </NavLink>
              <NavLink to="/support" className={navClass}>
                Support
              </NavLink>
            </nav>
            <div className="topbar-actions">
              <span className="account-chip">
                <Store size={15} color="#5B4BE8" />
                {state.activeUserName.split(' ').slice(0, 2).join(' ')}
              </span>
              <Link to="/orders" className="btn btn-icon" aria-label="Orders and quotations">
                <Bell size={18} />
                {pendingQuotes > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 6,
                      right: 6,
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: 'var(--emerald)',
                    }}
                  />
                )}
              </Link>
            </div>
          </header>
        </div>
      </div>

      <main className="container main-stack">{children}</main>

      <footer className="footer">
        <div className="container between" style={{ flexWrap: 'wrap' }}>
          <span className="small muted">
            B2B: Connecting small businesses directly to verified suppliers.
          </span>
          <div className="row">
            <Link to="/support" className="small" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Report a problem
            </Link>
            <Link to="/auth" className="small muted" style={{ fontWeight: 600 }}>
              Switch account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export function SidebarShell({
  portal,
  children,
}: {
  portal: 'supplier' | 'admin'
  children: ReactNode
}) {
  const { state } = useApp()
  const openRequests = state.requests.filter((r) => r.status === 'open').length
  const pendingSuppliers = state.suppliers.filter((s) => s.verification === 'pending').length

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `sidebar-link ${isActive ? 'active' : ''}`

  return (
    <div className="sidebar-shell">
      <aside className="sidebar">
        <div>
          <BrandLogo subtitle={portal === 'admin' ? 'Admin Console' : 'Supplier Portal'} />
          <nav className="sidebar-nav" aria-label="Workspace navigation">
            <NavLink to="/supplier/materials" className={linkClass}>
              <span className="row" style={{ gap: 10 }}>
                <Boxes size={18} /> My materials
              </span>
            </NavLink>
            <NavLink to="/supplier/requests" className={linkClass}>
              <span className="row" style={{ gap: 10 }}>
                <Inbox size={18} /> Buyer requests
              </span>
              {openRequests > 0 && (
                <span className="badge badge-count tabular">{openRequests}</span>
              )}
            </NavLink>
            <NavLink to="/admin" className={linkClass}>
              <span className="row" style={{ gap: 10 }}>
                <ShieldCheck size={18} /> Admin
              </span>
              {pendingSuppliers > 0 && (
                <span className="badge badge-amber tabular">{pendingSuppliers}</span>
              )}
            </NavLink>
          </nav>
        </div>

        <div className="stack-sm" style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
          <div className="box-subtle" style={{ padding: 12 }}>
            <div className="small" style={{ fontWeight: 700 }}>
              {portal === 'admin' ? 'B2B Trust & Safety' : 'Kovai Textile Mills'}
            </div>
            <div
              className="xs"
              style={{
                fontWeight: 600,
                color: portal === 'admin' ? 'var(--primary)' : 'var(--emerald)',
              }}
            >
              {portal === 'admin' ? 'Marketplace Admin' : 'Verified Supplier'}
            </div>
          </div>
          <Link to="/buyer" className="nav-pill" style={{ justifyContent: 'flex-start' }}>
            <ShoppingBag size={16} /> Buyer view
          </Link>
          <Link to="/auth" className="nav-pill" style={{ justifyContent: 'flex-start' }}>
            <LogOut size={16} /> Switch account
          </Link>
        </div>
      </aside>

      <div className="sidebar-main">
        <header className="mobile-bar">
          <BrandLogo />
          <div className="row" style={{ gap: 8 }}>
            <Link to="/supplier/materials" className="btn btn-secondary btn-sm">
              Materials
            </Link>
            <Link to="/supplier/requests" className="btn btn-secondary btn-sm">
              Requests
            </Link>
            <Link to="/admin" className="btn btn-tint btn-sm">
              Admin
            </Link>
          </div>
        </header>
        <main className="workspace">{children}</main>
      </div>
    </div>
  )
}
