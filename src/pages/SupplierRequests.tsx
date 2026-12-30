import { useState } from 'react'
import { ArrowRight, Send } from 'lucide-react'
import { formatINR } from '../data'
import { useApp } from '../context'
import { EmptyState, PageMotion, SidebarShell } from '../components/UI'

export default function SupplierRequests() {
  const { state, sendQuotation, advanceOrderStatus } = useApp()
  const [selectedId, setSelectedId] = useState(
    state.requests.find((r) => r.status === 'open')?.id ?? state.requests[0]?.id ?? '',
  )
  const selected = state.requests.find((r) => r.id === selectedId) ?? state.requests[0]

  const [pricePerKg, setPricePerKg] = useState(selected?.targetPricePerKg ?? 320)
  const [deliveryCharge, setDeliveryCharge] = useState(0)
  const [deliveryDate, setDeliveryDate] = useState('2026-12-31')

  const selectRequest = (id: string, targetPrice: number) => {
    setSelectedId(id)
    setPricePerKg(targetPrice)
  }

  const totalQuote = (selected?.quantityKg ?? 0) * pricePerKg + deliveryCharge

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selected || selected.status === 'quoted') return
    sendQuotation(selected.id, pricePerKg, deliveryCharge, deliveryDate)
  }

  return (
    <PageMotion>
      <SidebarShell portal="supplier">
        <section className="stack-sm">
          <h1 className="headline-lg">Buyer requests & quotations</h1>
          <p className="muted">
            Respond to incoming buyer purchase requests with direct ₹ quotations.
          </p>
        </section>

        <div className="grid-12">
          <section className="col-7 stack">
            <h2 className="title-lg">Incoming buyer requests</h2>
            {state.requests.length === 0 ? (
              <EmptyState
                title="No incoming requests"
                description="Switch to Buyer role and send a purchase request to test quoting."
              />
            ) : (
              state.requests.map((r) => (
                <article
                  key={r.id}
                  onClick={() => selectRequest(r.id, r.targetPricePerKg)}
                  className={`card card-interactive stack ${
                    selected?.id === r.id ? 'card-highlight' : ''
                  }`}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <h3 className="title-md">{r.buyerName}</h3>
                      <p className="small muted">
                        {r.distanceKm} km away · {r.materialName}, {r.spec} · {r.quantityKg} kg
                      </p>
                      <span className="xs muted">{r.note}</span>
                    </div>
                    <span
                      className={`badge ${
                        r.status === 'quoted' ? 'badge-emerald' : 'badge-primary'
                      }`}
                    >
                      {r.status === 'quoted' ? 'Quoted' : 'New request'}
                    </span>
                  </div>
                  <div className="box-subtle between" style={{ padding: 12 }}>
                    <span className="small muted" style={{ fontWeight: 600 }}>
                      Target budget
                    </span>
                    <span className="title-md tabular">
                      {formatINR(r.targetPricePerKg)}/kg ({formatINR(r.quantityKg * r.targetPricePerKg)})
                    </span>
                  </div>
                </article>
              ))
            )}

            <div className="stack" style={{ paddingTop: 12 }}>
              <h2 className="title-lg">Order status list</h2>
              <div className="card list-divide">
                {state.orders.map((o) => (
                  <div key={o.id} className="between" style={{ flexWrap: 'wrap', gap: 12 }}>
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="small" style={{ fontWeight: 700 }}>
                        Order #{o.id} · {o.buyerName}
                      </span>
                      <span className="xs muted tabular">
                        {o.quantityKg} kg {o.materialName} · {formatINR(o.total)}
                      </span>
                    </div>
                    <div className="row" style={{ gap: 8 }}>
                      <span
                        className={`badge ${
                          o.status === 'delivered'
                            ? 'badge-emerald'
                            : o.status === 'in_transit'
                              ? 'badge-primary'
                              : 'badge-amber'
                        }`}
                      >
                        {o.status === 'in_transit'
                          ? 'In transit'
                          : o.status === 'delivered'
                            ? 'Delivered'
                            : 'Confirmed'}
                      </span>
                      {o.status !== 'delivered' && (
                        <button
                          type="button"
                          className="btn btn-tint btn-sm"
                          onClick={() => advanceOrderStatus(o.id)}
                        >
                          {o.status === 'confirmed' ? 'Dispatch' : 'Mark delivered'}
                          <ArrowRight size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <aside className="col-5">
            <div className="card card-lg stack">
              <h2 className="title-lg">Send quotation</h2>
              {!selected ? (
                <p className="small muted">Select a buyer request to send a quote.</p>
              ) : (
                <>
                  <p className="small muted">
                    For <strong>{selected.buyerName}</strong> · {selected.quantityKg} kg{' '}
                    {selected.materialName} ({selected.spec})
                  </p>
                  <form onSubmit={handleSend} className="stack">
                    <label className="field">
                      <span className="field-label">Price (₹/kg)</span>
                      <input
                        type="number"
                        min={1}
                        className="input tabular"
                        value={pricePerKg}
                        onChange={(e) => setPricePerKg(Math.max(1, Number(e.target.value) || 1))}
                      />
                    </label>
                    <label className="field">
                      <span className="field-label">Delivery charge (₹)</span>
                      <input
                        type="number"
                        min={0}
                        className="input tabular"
                        value={deliveryCharge}
                        onChange={(e) => setDeliveryCharge(Math.max(0, Number(e.target.value) || 0))}
                      />
                    </label>
                    <label className="field">
                      <span className="field-label">Delivery date</span>
                      <input
                        type="date"
                        className="input"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                      />
                    </label>
                    <div className="box-subtle between">
                      <span className="small" style={{ fontWeight: 700 }}>
                        Total quotation
                      </span>
                      <span className="headline-md tabular" style={{ color: 'var(--primary)' }}>
                        {formatINR(totalQuote)}
                      </span>
                    </div>
                    <button
                      type="submit"
                      disabled={selected.status === 'quoted'}
                      className="btn btn-primary btn-lg btn-block"
                    >
                      <Send size={16} />{' '}
                      {selected.status === 'quoted' ? 'Quotation already sent' : 'Send quotation'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </aside>
        </div>
      </SidebarShell>
    </PageMotion>
  )
}
