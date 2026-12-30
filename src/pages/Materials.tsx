import { Link } from 'react-router-dom'
import { BadgeCheck, Search } from 'lucide-react'
import { CATEGORIES, formatINR } from '../data'
import type { CategoryId } from '../data'
import { useApp } from '../context'
import { BuyerShell, EmptyState, PageMotion, SafeImage } from '../components/UI'

export default function Materials() {
  const { state, setSearch, setActiveQtyKg } = useApp()

  const filtered = state.materials.filter((m) => {
    const matchCat = state.activeCategory === 'all' || m.category === state.activeCategory
    const q = state.searchQuery.trim().toLowerCase()
    const matchQuery =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.spec.toLowerCase().includes(q) ||
      m.qualityGrade.toLowerCase().includes(q)
    return matchCat && matchQuery
  })

  return (
    <PageMotion>
      <BuyerShell>
        <section className="between" style={{ flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div className="stack-sm">
            <h1 className="headline-lg">
              {state.activeCategory === 'all'
                ? 'All raw materials'
                : CATEGORIES.find((c) => c.id === state.activeCategory)?.name}
            </h1>
            <p className="muted">
              Select your required quantity in kg and compare verified suppliers directly.
            </p>
          </div>
          <div className="card card-sm row" style={{ borderRadius: 'var(--r-full)', padding: '6px 14px' }}>
            <span className="small muted" style={{ fontWeight: 600 }}>
              Active quantity:
            </span>
            <input
              type="number"
              min={1}
              value={state.activeQtyKg}
              onChange={(e) => setActiveQtyKg(Number(e.target.value))}
              className="tabular"
              style={{
                width: 64,
                border: '1px solid var(--line)',
                borderRadius: 999,
                padding: '4px 10px',
                fontWeight: 700,
                color: 'var(--primary)',
                textAlign: 'center',
              }}
            />
            <span className="small" style={{ fontWeight: 700, color: 'var(--primary)' }}>
              kg
            </span>
          </div>
        </section>

        <section className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div className="tabs" role="tablist" aria-label="Filter by category">
            <button
              type="button"
              className={`tab-btn ${state.activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSearch(state.searchQuery, 'all')}
            >
              All
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`tab-btn ${state.activeCategory === c.id ? 'active' : ''}`}
                onClick={() => setSearch(state.searchQuery, c.id as CategoryId)}
              >
                {c.short}
              </button>
            ))}
          </div>

          <div className="input-wrap" style={{ maxWidth: 320, minWidth: 220 }}>
            <span className="input-icon">
              <Search size={16} />
            </span>
            <input
              className="input input-pill"
              value={state.searchQuery}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cotton fabric, GSM..."
            />
          </div>
        </section>

        {filtered.length === 0 ? (
          <EmptyState
            title="No matching materials"
            description="Try clearing your search or switching to all categories."
            action={
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSearch('', 'all', 50)}
              >
                Show all materials
              </button>
            }
          />
        ) : (
          <section className="grid grid-4">
            {filtered.map((mat) => {
              const sup = state.suppliers.find((s) => s.id === mat.supplierId)
              const estTotal = mat.pricePerKg * state.activeQtyKg
              return (
                <article key={mat.id} className="card card-sm card-interactive stack">
                  <SafeImage src={mat.imageUrl} alt={mat.name} className="thumb" />
                  <div className="stack-sm" style={{ gap: 4 }}>
                    <div className="between">
                      <span className="xs muted" style={{ fontWeight: 600 }}>
                        {sup?.name ?? 'Supplier'}
                      </span>
                      {sup?.verification === 'verified' ? (
                        <span className="badge badge-emerald">
                          <BadgeCheck size={12} /> Verified
                        </span>
                      ) : (
                        <span className="badge badge-amber">Pending</span>
                      )}
                    </div>
                    <h2 className="title-md">{mat.name}</h2>
                    <p className="xs muted">{mat.spec}</p>
                  </div>
                  <div className="box-subtle between" style={{ padding: 10 }}>
                    <div>
                      <div className="xs muted">Price</div>
                      <div className="title-md tabular">{formatINR(mat.pricePerKg)}/kg</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="xs muted">{state.activeQtyKg} kg</div>
                      <div className="small tabular" style={{ fontWeight: 700, color: 'var(--primary)' }}>
                        {formatINR(estTotal)}
                      </div>
                    </div>
                  </div>
                  <div className="row" style={{ gap: 8 }}>
                    <Link to={`/product/${mat.id}`} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                      Quality
                    </Link>
                    <Link
                      to="/compare"
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                      onClick={() => setSearch(mat.name, mat.category, state.activeQtyKg)}
                    >
                      Compare
                    </Link>
                  </div>
                </article>
              )
            })}
          </section>
        )}
      </BuyerShell>
    </PageMotion>
  )
}
