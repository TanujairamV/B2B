import { useState } from 'react'
import { Clock, Plus, TrendingDown, Users } from 'lucide-react'
import { formatINR } from '../data'
import { useApp } from '../context'
import { BuyerShell, PageMotion, SafeImage } from '../components/UI'

export default function GroupPurchase() {
  const { state, joinGroupPool, createGroupPool } = useApp()
  const [joinQty, setJoinQty] = useState<Record<string, number>>({})
  const [newMatId, setNewMatId] = useState(state.materials[0]?.id ?? '')
  const [newTarget, setNewTarget] = useState(250)
  const [newBulkPrice, setNewBulkPrice] = useState(290)

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMatId) return
    createGroupPool(newMatId, newTarget, newBulkPrice)
  }

  return (
    <PageMotion>
      <BuyerShell>
        <section className="stack-sm">
          <h1 className="headline-lg">Group purchase pool</h1>
          <p className="muted">
            Combine orders with nearby small businesses to unlock direct mill bulk pricing.
          </p>
        </section>

        <section className="grid-12">
          <div className="col-8 stack">
            {state.groupPools.map((pool) => {
              const pct = Math.min(100, Math.round((pool.joinedKg / pool.targetKg) * 100))
              const addKg = joinQty[pool.id] ?? 50
              const savePerKg = Math.max(0, pool.regularPricePerKg - pool.bulkPricePerKg)
              const saveTotal = savePerKg * addKg
              return (
                <article key={pool.id} className="card card-lg stack">
                  <div className="between" style={{ flexWrap: 'wrap', gap: 14 }}>
                    <div className="row" style={{ gap: 14 }}>
                      <SafeImage src={pool.imageUrl} alt={pool.materialName} className="thumb-sm" />
                      <div className="stack-sm" style={{ gap: 2 }}>
                        <h2 className="title-lg">{pool.materialName}</h2>
                        <span className="small muted">
                          {pool.spec} · {pool.supplierName}
                        </span>
                      </div>
                    </div>
                    <span className="badge badge-emerald">
                      <TrendingDown size={13} /> Save {formatINR(savePerKg)}/kg
                    </span>
                  </div>

                  <div className="grid grid-3" style={{ gap: 12 }}>
                    <div className="box-subtle">
                      <div className="xs muted">Regular price</div>
                      <div className="title-md muted tabular" style={{ textDecoration: 'line-through' }}>
                        {formatINR(pool.regularPricePerKg)}/kg
                      </div>
                    </div>
                    <div className="box-subtle" style={{ background: 'var(--emerald-soft)', borderColor: 'transparent' }}>
                      <div className="xs" style={{ color: 'var(--emerald-ink)' }}>
                        Bulk pool price
                      </div>
                      <div className="title-lg tabular" style={{ color: 'var(--emerald-ink)' }}>
                        {formatINR(pool.bulkPricePerKg)}/kg
                      </div>
                    </div>
                    <div className="box-subtle">
                      <div className="xs muted row" style={{ gap: 4 }}>
                        <Clock size={12} /> Closes in
                      </div>
                      <div className="title-md">{pool.endsIn}</div>
                    </div>
                  </div>

                  <div className="stack-sm">
                    <div className="between">
                      <span className="small" style={{ fontWeight: 700 }}>
                        <span className="tabular">{pool.joinedKg}</span> / {pool.targetKg} kg joined
                      </span>
                      <span className="small muted row" style={{ gap: 5 }}>
                        <Users size={15} /> {pool.participants} businesses · {pct}%
                      </span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    {pool.joinedByMeKg > 0 && (
                      <span className="badge badge-primary" style={{ width: 'fit-content' }}>
                        You committed {pool.joinedByMeKg} kg to this pool
                      </span>
                    )}
                  </div>

                  <div className="row-wrap" style={{ justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid var(--line)' }}>
                    <div className="row" style={{ gap: 8 }}>
                      <span className="small muted" style={{ fontWeight: 600 }}>
                        Your share:
                      </span>
                      <input
                        type="number"
                        min={10}
                        step={5}
                        className="input tabular"
                        style={{ width: 92, padding: '8px 12px' }}
                        value={addKg}
                        onChange={(e) =>
                          setJoinQty((prev) => ({
                            ...prev,
                            [pool.id]: Math.max(5, Number(e.target.value) || 5),
                          }))
                        }
                      />
                      <span className="small muted">
                        kg (save <strong className="tabular">{formatINR(saveTotal)}</strong>)
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => joinGroupPool(pool.id, addKg)}
                    >
                      Join with {addKg} kg
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <aside className="col-4">
            <form onSubmit={handleCreate} className="card card-lg stack">
              <div className="row" style={{ gap: 8 }}>
                <Plus size={18} color="#5B4BE8" />
                <h2 className="title-lg">Start a new pool</h2>
              </div>
              <p className="small muted">
                Invite nearby buyers to share a high-MOQ mill lot.
              </p>

              <label className="field">
                <span className="field-label">Material</span>
                <select
                  className="select"
                  value={newMatId}
                  onChange={(e) => {
                    const id = e.target.value
                    setNewMatId(id)
                    const m = state.materials.find((x) => x.id === id)
                    if (m) setNewBulkPrice(Math.round(m.pricePerKg * 0.9))
                  }}
                >
                  {state.materials.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({formatINR(m.pricePerKg)}/kg)
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="field-label">Target pool size (kg)</span>
                <input
                  type="number"
                  min={50}
                  className="input tabular"
                  value={newTarget}
                  onChange={(e) => setNewTarget(Number(e.target.value) || 50)}
                />
              </label>

              <label className="field">
                <span className="field-label">Target bulk price (₹/kg)</span>
                <input
                  type="number"
                  min={1}
                  className="input tabular"
                  value={newBulkPrice}
                  onChange={(e) => setNewBulkPrice(Number(e.target.value) || 1)}
                />
              </label>

              <button type="submit" className="btn btn-tint btn-block">
                Create group pool
              </button>
            </form>
          </aside>
        </section>
      </BuyerShell>
    </PageMotion>
  )
}
