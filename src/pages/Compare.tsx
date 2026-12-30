import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AlertTriangle,
  BadgeCheck,
  MapPin,
  PackageCheck,
  Send,
  Star,
  Users,
} from 'lucide-react'
import { formatINR } from '../data'
import { useApp } from '../context'
import { BuyerShell, EmptyState, PageMotion, SafeImage } from '../components/UI'

type SortKey = 'match' | 'price' | 'distance'

export default function Compare() {
  const { state, setActiveQtyKg, createRequest } = useApp()
  const navigate = useNavigate()
  const [sortBy, setSortBy] = useState<SortKey>('match')

  const matched = useMemo(() => {
    const q = state.searchQuery.trim().toLowerCase()
    const items = state.materials
      .filter((m) => {
        if (!q) return m.name.toLowerCase().includes('cotton fabric')
        return (
          m.name.toLowerCase().includes(q) ||
          m.spec.toLowerCase().includes(q)
        )
      })
      .map((mat) => {
        const supplier = state.suppliers.find((s) => s.id === mat.supplierId)
        return { mat, supplier }
      })
      .filter((x) => Boolean(x.supplier))

    const base =
      items.length > 0
        ? items
        : state.materials
            .slice(0, 3)
            .map((mat) => ({
              mat,
              supplier: state.suppliers.find((s) => s.id === mat.supplierId),
            }))
            .filter((x) => Boolean(x.supplier))

    return [...base].sort((a, b) => {
      if (sortBy === 'price') return a.mat.pricePerKg - b.mat.pricePerKg
      if (sortBy === 'distance')
        return (a.supplier?.distanceKm ?? 999) - (b.supplier?.distanceKm ?? 999)
      const aOk = state.activeQtyKg >= a.mat.moqKg ? 0 : 1
      const bOk = state.activeQtyKg >= b.mat.moqKg ? 0 : 1
      if (aOk !== bOk) return aOk - bOk
      return a.mat.pricePerKg - b.mat.pricePerKg
    })
  }, [state.materials, state.suppliers, state.searchQuery, state.activeQtyKg, sortBy])

  const bestId = matched.find((x) => state.activeQtyKg >= x.mat.moqKg)?.mat.id

  const handleQuickRequest = (materialId: string) => {
    createRequest(materialId, state.activeQtyKg, `Direct request from supplier comparison (${state.activeQtyKg} kg).`)
    navigate('/orders')
  }

  return (
    <PageMotion>
      <BuyerShell>
        <section className="card between" style={{ flexWrap: 'wrap', gap: 16 }}>
          <div className="row" style={{ gap: 14 }}>
            <SafeImage
              src={matched[0]?.mat.imageUrl ?? ''}
              alt={state.searchQuery || 'Cotton fabric'}
              className="thumb-sm"
            />
            <div className="stack-sm" style={{ gap: 2 }}>
              <span className="badge badge-primary" style={{ width: 'fit-content' }}>
                Comparing {matched.length} suppliers
              </span>
              <h1 className="headline-md">
                {matched[0]?.mat.name ?? 'Cotton fabric'}
              </h1>
              <p className="small muted">{matched[0]?.mat.spec ?? '180 GSM · White Combed'}</p>
            </div>
          </div>

          <div className="row-wrap" style={{ gap: 10 }}>
            <div className="box-subtle row" style={{ padding: '6px 14px', borderRadius: 999 }}>
              <span className="small muted" style={{ fontWeight: 600 }}>
                Quantity
              </span>
              <input
                type="number"
                min={1}
                value={state.activeQtyKg}
                onChange={(e) => setActiveQtyKg(Number(e.target.value))}
                className="tabular"
                style={{
                  width: 68,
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

            <div className="tabs" role="tablist" aria-label="Sort suppliers">
              <button
                type="button"
                className={`tab-btn ${sortBy === 'match' ? 'active' : ''}`}
                onClick={() => setSortBy('match')}
              >
                Best Match
              </button>
              <button
                type="button"
                className={`tab-btn ${sortBy === 'price' ? 'active' : ''}`}
                onClick={() => setSortBy('price')}
              >
                Lowest Price
              </button>
              <button
                type="button"
                className={`tab-btn ${sortBy === 'distance' ? 'active' : ''}`}
                onClick={() => setSortBy('distance')}
              >
                Nearest
              </button>
            </div>
          </div>
        </section>

        {matched.length === 0 ? (
          <EmptyState
            title="No suppliers found"
            description="Adjust your search to compare available suppliers."
            action={
              <Link to="/materials" className="btn btn-primary">
                Browse materials
              </Link>
            }
          />
        ) : (
          <>
            <section className="grid grid-3">
              {matched.map(({ mat, supplier }) => {
                if (!supplier) return null
                const isBest = mat.id === bestId
                const belowMoq = state.activeQtyKg < mat.moqKg
                const total = mat.pricePerKg * state.activeQtyKg
                return (
                  <article
                    key={mat.id}
                    className={`card stack ${isBest ? 'card-highlight' : ''}`}
                    style={{ justifyContent: 'space-between' }}
                  >
                    <div className="stack">
                      <div className="between" style={{ alignItems: 'flex-start' }}>
                        <div className="stack-sm" style={{ gap: 2 }}>
                          <h2 className="title-lg">{supplier.name}</h2>
                          <span className="xs muted row" style={{ gap: 4 }}>
                            <MapPin size={13} /> {supplier.city} · {supplier.distanceKm} km away
                          </span>
                        </div>
                        {isBest ? (
                          <span className="badge badge-emerald">
                            <BadgeCheck size={13} /> Best Match
                          </span>
                        ) : supplier.verification === 'verified' ? (
                          <span className="badge badge-primary">Verified</span>
                        ) : (
                          <span className="badge badge-amber">Pending Review</span>
                        )}
                      </div>

                      <div className="box-subtle between">
                        <div>
                          <div className="xs muted">Unit price</div>
                          <div className="headline-md tabular">{formatINR(mat.pricePerKg)}/kg</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div className="xs muted">{state.activeQtyKg} kg total</div>
                          <div className="title-lg tabular" style={{ color: 'var(--primary)' }}>
                            {formatINR(total)}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-2" style={{ gap: 10 }}>
                        <div className="small muted row" style={{ gap: 5 }}>
                          <PackageCheck size={15} color="#0E9F6E" />
                          <span className="tabular">{mat.stockKg} kg stock</span>
                        </div>
                        <div className="small muted row" style={{ gap: 5 }}>
                          <Star size={15} color="#B45309" />
                          <span className="tabular">
                            {supplier.rating} ({supplier.reviews})
                          </span>
                        </div>
                      </div>

                      {belowMoq && (
                        <div className="badge badge-amber" style={{ width: 'fit-content', padding: '6px 12px' }}>
                          <AlertTriangle size={14} /> Minimum order is {mat.moqKg} kg
                        </div>
                      )}
                    </div>

                    <div className="stack-sm" style={{ paddingTop: 12, borderTop: '1px solid var(--line)' }}>
                      <Link to={`/product/${mat.id}`} className="btn btn-secondary btn-block">
                        View quality
                      </Link>
                      {belowMoq ? (
                        <Link to="/group-buy" className="btn btn-tint btn-block">
                          <Users size={16} /> Join group buy ({mat.moqKg} kg MOQ)
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-primary btn-block"
                          onClick={() => handleQuickRequest(mat.id)}
                        >
                          <Send size={15} /> Send purchase request
                        </button>
                      )}
                    </div>
                  </article>
                )
              })}
            </section>

            <section className="card stack">
              <h2 className="title-lg">Side-by-side matrix</h2>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Supplier</th>
                      <th>Grade</th>
                      <th>Price / kg</th>
                      <th>Total ({state.activeQtyKg} kg)</th>
                      <th>MOQ</th>
                      <th>Stock</th>
                      <th>Distance</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matched.map(({ mat, supplier }) => {
                      if (!supplier) return null
                      return (
                        <tr key={`row-${mat.id}`}>
                          <td style={{ fontWeight: 700 }}>{supplier.name}</td>
                          <td className="small muted">{mat.qualityGrade}</td>
                          <td className="tabular" style={{ fontWeight: 700 }}>
                            {formatINR(mat.pricePerKg)}
                          </td>
                          <td className="tabular" style={{ fontWeight: 700, color: 'var(--primary)' }}>
                            {formatINR(mat.pricePerKg * state.activeQtyKg)}
                          </td>
                          <td className="tabular">{mat.moqKg} kg</td>
                          <td className="tabular">{mat.stockKg} kg</td>
                          <td className="tabular">{supplier.distanceKm} km</td>
                          <td>
                            {supplier.verification === 'verified' ? (
                              <span className="badge badge-emerald">Verified</span>
                            ) : (
                              <span className="badge badge-amber">Pending</span>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </BuyerShell>
    </PageMotion>
  )
}
