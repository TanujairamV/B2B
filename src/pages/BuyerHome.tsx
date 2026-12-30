import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Armchair,
  ArrowRight,
  BadgeCheck,
  Bolt,
  Hammer,
  Search,
  Shirt,
  ShoppingBasket,
  Users,
} from 'lucide-react'
import { CATEGORIES, formatINR } from '../data'
import type { CategoryId } from '../data'
import { useApp } from '../context'
import { BuyerShell, PageMotion, SafeImage } from '../components/UI'

const catIcon = (id: CategoryId) => {
  if (id === 'textile') return <Shirt size={20} />
  if (id === 'food') return <ShoppingBasket size={20} />
  if (id === 'furniture') return <Armchair size={20} />
  if (id === 'construction') return <Hammer size={20} />
  return <Bolt size={20} />
}

export default function BuyerHome() {
  const { state, setSearch } = useApp()
  const navigate = useNavigate()
  const [query, setQuery] = useState(state.searchQuery || 'Cotton fabric')
  const [qty, setQty] = useState(state.activeQtyKg || 50)

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearch(query, 'all', qty)
    navigate('/compare')
  }

  const popular = state.materials.slice(0, 4)
  const pendingQuotes = state.quotations.filter((q) => q.status === 'pending')

  return (
    <PageMotion>
      <BuyerShell>
        <section className="hero" style={{ padding: 36 }}>
          <div className="hero-glow-v" />
          <div className="hero-glow-m" />
          <div className="hero-inner stack-lg" style={{ maxWidth: 820 }}>
            <div className="stack-sm">
              <h1 className="headline-lg">What do you need today?</h1>
              <p className="muted">
                Search raw materials and compare verified suppliers side by side.
              </p>
            </div>
            <form onSubmit={submitSearch} className="row-wrap" style={{ gap: 10 }}>
              <div className="input-wrap" style={{ minWidth: 220 }}>
                <span className="input-icon">
                  <Search size={18} />
                </span>
                <input
                  className="input input-pill"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cotton fabric, yarn, GSM..."
                />
              </div>
              <input
                type="number"
                min={1}
                className="input input-pill tabular"
                style={{ width: 120 }}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value) || 1)}
                aria-label="Quantity in kg"
              />
              <span className="small muted" style={{ fontWeight: 600 }}>
                kg
              </span>
              <button type="submit" className="btn btn-primary btn-lg">
                Compare suppliers <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </section>

        <section className="stack">
          <h2 className="headline-md">Categories</h2>
          <div className="grid grid-5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSearch('', cat.id, qty)
                  navigate('/materials')
                }}
                className={`card card-sm card-interactive row ${
                  cat.id === 'textile' ? 'card-highlight' : ''
                }`}
                style={{ cursor: 'pointer', textAlign: 'left', gap: 12 }}
              >
                <span
                  className="icon-tile"
                  style={{
                    width: 40,
                    height: 40,
                    background:
                      cat.tone === 'emerald'
                        ? 'var(--emerald-soft)'
                        : cat.tone === 'amber'
                          ? 'var(--amber-soft)'
                          : 'var(--primary-soft)',
                    color:
                      cat.tone === 'emerald'
                        ? 'var(--emerald)'
                        : cat.tone === 'amber'
                          ? 'var(--amber)'
                          : 'var(--primary)',
                  }}
                >
                  {catIcon(cat.id)}
                </span>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{cat.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="grid-12">
          <div className="col-8 stack">
            <div className="between">
              <h2 className="headline-md">Popular materials</h2>
              <Link to="/materials" className="small" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                View all materials
              </Link>
            </div>
            <div className="grid grid-2">
              {popular.map((mat) => {
                const sup = state.suppliers.find((s) => s.id === mat.supplierId)
                return (
                  <article key={mat.id} className="card card-sm card-interactive stack">
                    <SafeImage src={mat.imageUrl} alt={mat.name} className="thumb" />
                    <div className="between" style={{ alignItems: 'flex-start' }}>
                      <div>
                        <h3 className="title-md">{mat.name}</h3>
                        <p className="small muted">{mat.spec}</p>
                      </div>
                      {sup?.verification === 'verified' && (
                        <span className="badge badge-emerald">
                          <BadgeCheck size={13} /> Verified
                        </span>
                      )}
                    </div>
                    <div className="between">
                      <span className="title-lg tabular">{formatINR(mat.pricePerKg)}/kg</span>
                      <span className="xs muted tabular">Stock: {mat.stockKg} kg</span>
                    </div>
                    <div className="row" style={{ gap: 8 }}>
                      <Link to={`/product/${mat.id}`} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                        View quality
                      </Link>
                      <Link
                        to="/compare"
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1 }}
                        onClick={() => setSearch(mat.name, mat.category, qty)}
                      >
                        Compare
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          <div className="col-4 stack">
            <div className="card stack">
              <div className="between">
                <h2 className="title-lg">Active quotations</h2>
                <span className="badge badge-primary tabular">{pendingQuotes.length} open</span>
              </div>
              {pendingQuotes.length === 0 ? (
                <p className="small muted">
                  No pending quotations yet. Send a purchase request to get started.
                </p>
              ) : (
                <div className="list-divide">
                  {pendingQuotes.map((q) => (
                    <div key={q.id} className="stack-sm">
                      <div className="between">
                        <span className="small" style={{ fontWeight: 700 }}>
                          {q.supplierName}
                        </span>
                        <span className="badge badge-emerald">#{q.id}</span>
                      </div>
                      <span className="xs muted">
                        {q.materialName} · {q.quantityKg} kg · {formatINR(q.pricePerKg)}/kg
                      </span>
                      <div className="between">
                        <span className="title-md tabular" style={{ color: 'var(--primary)' }}>
                          {formatINR(q.quantityKg * q.pricePerKg + q.deliveryCharge)}
                        </span>
                        <Link to="/orders" className="btn btn-tint btn-sm">
                          View quote
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card stack-sm" style={{ background: 'var(--primary-soft)', borderColor: 'transparent' }}>
              <div className="row" style={{ gap: 8 }}>
                <Users size={18} color="#5B4BE8" />
                <span className="title-md" style={{ color: 'var(--primary-ink)' }}>
                  Save with Group Buy
                </span>
              </div>
              <p className="small" style={{ color: 'var(--primary-ink)', opacity: 0.85 }}>
                Combine your 50 kg order with nearby buyers to unlock ₹288/kg bulk mill pricing.
              </p>
              <Link to="/group-buy" className="btn btn-primary btn-sm" style={{ width: 'fit-content' }}>
                Explore pools <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </BuyerShell>
    </PageMotion>
  )
}
