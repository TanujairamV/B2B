import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  ClipboardList,
  Package,
  Truck,
} from 'lucide-react'
import { formatINR } from '../data'
import type { Order } from '../data'
import { useApp } from '../context'
import { BuyerShell, EmptyState, PageMotion } from '../components/UI'

type Tab = 'requests' | 'quotations' | 'orders'

const statusRank = (status: Order['status']) =>
  status === 'confirmed' ? 0 : status === 'in_transit' ? 1 : 2

export default function Orders() {
  const { state, acceptQuotation, declineQuotation, setRole } = useApp()
  const [tab, setTab] = useState<Tab>('quotations')
  const [selectedOrderId, setSelectedOrderId] = useState<string>(state.orders[0]?.id ?? '')

  const pendingQuotes = state.quotations.filter((q) => q.status === 'pending').length
  const trackedOrder =
    state.orders.find((o) => o.id === selectedOrderId) ?? state.orders[0] ?? null

  const handleAccept = (quotationId: string) => {
    const newOrderId = acceptQuotation(quotationId)
    if (newOrderId) {
      setSelectedOrderId(newOrderId)
      setTab('orders')
    }
  }

  return (
    <PageMotion>
      <BuyerShell>
        <section className="between" style={{ flexWrap: 'wrap', gap: 16 }}>
          <h1 className="headline-lg">Orders & Quotations</h1>

          <div className="tabs" role="tablist" aria-label="Order stages">
            <button
              type="button"
              className={`tab-btn ${tab === 'requests' ? 'active' : ''}`}
              onClick={() => setTab('requests')}
            >
              Requests <span className="badge badge-neutral tabular">{state.requests.length}</span>
            </button>
            <button
              type="button"
              className={`tab-btn ${tab === 'quotations' ? 'active' : ''}`}
              onClick={() => setTab('quotations')}
            >
              Quotations
              {pendingQuotes > 0 && (
                <span className="badge badge-emerald tabular">{pendingQuotes}</span>
              )}
            </button>
            <button
              type="button"
              className={`tab-btn ${tab === 'orders' ? 'active' : ''}`}
              onClick={() => setTab('orders')}
            >
              Orders <span className="badge badge-neutral tabular">{state.orders.length}</span>
            </button>
          </div>
        </section>

        {tab === 'requests' && (
          <section className="stack">
            {state.requests.length === 0 ? (
              <EmptyState
                title="No purchase requests yet"
                description="Compare suppliers and send a direct purchase request to receive ₹ quotations."
                action={
                  <Link to="/compare" className="btn btn-primary">
                    Compare suppliers
                  </Link>
                }
              />
            ) : (
              <div className="card stack">
                <div className="between" style={{ flexWrap: 'wrap' }}>
                  <h2 className="title-lg">Sent purchase requests</h2>
                  <Link
                    to="/supplier/requests"
                    className="btn btn-tint btn-sm"
                    onClick={() => setRole('supplier')}
                  >
                    Switch to Supplier to send quote
                  </Link>
                </div>
                <div className="list-divide">
                  {state.requests.map((r) => (
                    <div key={r.id} className="between" style={{ flexWrap: 'wrap' }}>
                      <div className="stack-sm" style={{ gap: 2 }}>
                        <div className="row" style={{ gap: 8 }}>
                          <span className="title-md">{r.supplierName}</span>
                          <span className="badge badge-neutral">#{r.id}</span>
                        </div>
                        <span className="small muted">
                          {r.materialName} · {r.spec} · {r.quantityKg} kg · Est.{' '}
                          <strong className="tabular">
                            {formatINR(r.quantityKg * r.targetPricePerKg)}
                          </strong>
                        </span>
                        <span className="xs muted">{r.note}</span>
                      </div>
                      <span
                        className={`badge ${
                          r.status === 'quoted'
                            ? 'badge-emerald'
                            : r.status === 'open'
                              ? 'badge-amber'
                              : 'badge-neutral'
                        }`}
                      >
                        {r.status === 'quoted'
                          ? 'Quotation received'
                          : r.status === 'open'
                            ? 'Awaiting quote'
                            : 'Closed'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {tab === 'quotations' && (
          <section className="grid-12">
            <div className="col-7 stack">
              {state.quotations.length === 0 ? (
                <EmptyState
                  title="No quotations yet"
                  description="Once a supplier responds to your request, their quote appears here."
                />
              ) : (
                state.quotations.map((q) => {
                  const matCost = q.quantityKg * q.pricePerKg
                  const total = matCost + q.deliveryCharge
                  return (
                    <article key={q.id} className="card card-lg stack">
                      <div className="between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
                        <div className="stack-sm" style={{ gap: 4 }}>
                          <div className="row" style={{ gap: 8 }}>
                            <span
                              className={`badge ${
                                q.status === 'accepted'
                                  ? 'badge-emerald'
                                  : q.status === 'declined'
                                    ? 'badge-error'
                                    : 'badge-primary'
                              }`}
                            >
                              Quotation #{q.id}
                            </span>
                            <span className="badge badge-neutral">{q.status}</span>
                          </div>
                          <h2 className="headline-md">{q.supplierName}</h2>
                          <p className="small muted">
                            {q.materialName} · {q.spec} · {q.quantityKg} kg
                          </p>
                        </div>
                        <span className="xs muted" style={{ fontWeight: 600 }}>
                          Delivery: {q.deliveryDate}
                        </span>
                      </div>

                      <div className="box-subtle stack-sm">
                        <div className="between">
                          <span className="small muted">
                            Material cost ({q.quantityKg} kg × {formatINR(q.pricePerKg)}/kg)
                          </span>
                          <span className="small tabular" style={{ fontWeight: 700 }}>
                            {formatINR(matCost)}
                          </span>
                        </div>
                        <div className="between">
                          <span className="small muted">
                            Direct transport ({q.distanceKm} km)
                          </span>
                          <span
                            className="small tabular"
                            style={{
                              fontWeight: 700,
                              color: q.deliveryCharge === 0 ? 'var(--emerald)' : 'var(--ink)',
                            }}
                          >
                            {q.deliveryCharge === 0 ? 'Free' : formatINR(q.deliveryCharge)}
                          </span>
                        </div>
                        <div className="divider" />
                        <div className="between">
                          <span className="title-md">Total payable</span>
                          <span className="headline-md tabular" style={{ color: 'var(--primary)' }}>
                            {formatINR(total)}
                          </span>
                        </div>
                      </div>

                      {q.status === 'pending' && (
                        <div className="row-wrap">
                          <button
                            type="button"
                            className="btn btn-primary btn-lg"
                            style={{ flex: 1 }}
                            onClick={() => handleAccept(q.id)}
                          >
                            Accept quotation
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-lg"
                            onClick={() => declineQuotation(q.id)}
                          >
                            Decline
                          </button>
                        </div>
                      )}
                    </article>
                  )
                })
              )}
            </div>

            <div className="col-5">
              <DeliveryTracker order={trackedOrder} />
            </div>
          </section>
        )}

        {tab === 'orders' && (
          <section className="grid-12">
            <div className="col-7 stack">
              {state.orders.length === 0 ? (
                <EmptyState
                  title="No active orders"
                  description="Accept a supplier quotation to start tracking delivery."
                />
              ) : (
                state.orders.map((o) => (
                  <article
                    key={o.id}
                    onClick={() => setSelectedOrderId(o.id)}
                    className={`card card-interactive stack-sm ${
                      trackedOrder?.id === o.id ? 'card-highlight' : ''
                    }`}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="between">
                      <div className="row" style={{ gap: 8 }}>
                        <span className="title-md">Order #{o.id}</span>
                        <span className="badge badge-neutral">{o.supplierName}</span>
                      </div>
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
                    </div>
                    <div className="between">
                      <span className="small muted">
                        {o.materialName} · {o.quantityKg} kg · {o.spec}
                      </span>
                      <span className="title-md tabular" style={{ color: 'var(--primary)' }}>
                        {formatINR(o.total)}
                      </span>
                    </div>
                    <div className="between">
                      <span className="xs muted">{o.eta}</span>
                      <Link
                        to="/support"
                        className="xs"
                        style={{ color: 'var(--amber)', fontWeight: 600 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        Report a problem
                      </Link>
                    </div>
                  </article>
                ))
              )}
            </div>

            <div className="col-5">
              <DeliveryTracker order={trackedOrder} />
            </div>
          </section>
        )}
      </BuyerShell>
    </PageMotion>
  )
}

function DeliveryTracker({ order }: { order: Order | null }) {
  if (!order) {
    return (
      <div className="card stack-sm">
        <h2 className="title-lg">Delivery tracker</h2>
        <p className="small muted">Select or accept an order to track its delivery progress.</p>
      </div>
    )
  }

  const rank = statusRank(order.status)
  const steps = [
    {
      title: `Order confirmed with ${order.supplierName}`,
      desc: `${order.quantityKg} kg ${order.materialName} packed`,
      icon: <CheckCircle2 size={17} />,
      done: rank >= 0,
    },
    {
      title: `In transit · ${order.distanceKm} km route`,
      desc: order.eta,
      icon: <Truck size={17} />,
      done: rank >= 1,
    },
    {
      title: 'Delivered & inspected',
      desc: 'Confirm receipt at warehouse',
      icon: <Package size={17} />,
      done: rank >= 2,
    },
  ]

  return (
    <article className="card card-lg stack-lg">
      <div className="between">
        <h2 className="title-lg">Delivery tracker</h2>
        <span className="badge badge-primary tabular">Order #{order.id}</span>
      </div>
      <ol className="tracker">
        {steps.map((s, idx) => (
          <li key={s.title} className="tracker-item">
            <span
              className="tracker-dot"
              style={{
                background: s.done
                  ? idx === 0 || rank >= 2
                    ? 'var(--emerald-soft)'
                    : 'var(--primary-soft)'
                  : 'var(--bg)',
                color: s.done
                  ? idx === 0 || rank >= 2
                    ? 'var(--emerald)'
                    : 'var(--primary)'
                  : 'var(--ink-2)',
                border: s.done ? 'none' : '1px solid var(--line)',
              }}
            >
              {s.icon}
            </span>
            <div className="stack-sm" style={{ gap: 2 }}>
              <span className="small" style={{ fontWeight: 700, color: s.done ? 'var(--ink)' : 'var(--ink-2)' }}>
                {s.title}
              </span>
              <span className="xs muted">{s.desc}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className="box-subtle row" style={{ gap: 10 }}>
        <ClipboardList size={18} color="#5B4BE8" />
        <span className="xs muted">
          Tip: Switch to the Supplier role in the bottom bar to advance this order status live.
        </span>
      </div>
    </article>
  )
}
