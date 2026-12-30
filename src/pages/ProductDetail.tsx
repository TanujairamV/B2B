import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Clock,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react'
import { formatINR } from '../data'
import { useApp } from '../context'
import { BuyerShell, EmptyState, PageMotion, SafeImage } from '../components/UI'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, createRequest } = useApp()
  const mat = state.materials.find((m) => m.id === id) ?? state.materials[0]
  const supplier = state.suppliers.find((s) => s.id === mat?.supplierId)
  const [activePhoto, setActivePhoto] = useState(0)
  const [qty, setQty] = useState(Math.max(state.activeQtyKg, mat?.moqKg ?? 50))
  const [note, setNote] = useState('Please include GST invoice and GSM test report.')

  if (!mat || !supplier) {
    return (
      <BuyerShell>
        <EmptyState
          title="Material not found"
          description="The requested material listing is no longer available."
          action={
            <Link to="/materials" className="btn btn-primary">
              Back to materials
            </Link>
          }
        />
      </BuyerShell>
    )
  }

  const gallery = mat.gallery.length > 0 ? mat.gallery : [mat.imageUrl]
  const belowMoq = qty < mat.moqKg
  const total = qty * mat.pricePerKg

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (belowMoq) return
    createRequest(mat.id, qty, note)
    navigate('/orders')
  }

  return (
    <PageMotion>
      <BuyerShell>
        <div>
          <Link to="/compare" className="small row" style={{ color: 'var(--primary)', fontWeight: 600, width: 'fit-content' }}>
            <ArrowLeft size={16} /> Back to supplier comparison
          </Link>
        </div>

        <section className="grid-12" style={{ gap: 28 }}>
          <div className="col-5 stack">
            <div className="card card-sm">
              <SafeImage
                src={gallery[activePhoto] ?? mat.imageUrl}
                alt={mat.name}
                className="thumb-hero"
              />
            </div>
            {gallery.length > 1 && (
              <div className="row" style={{ gap: 10 }}>
                {gallery.map((url, idx) => (
                  <button
                    key={`${url}-${idx}`}
                    type="button"
                    onClick={() => setActivePhoto(idx)}
                    style={{
                      padding: 4,
                      borderRadius: 14,
                      border:
                        activePhoto === idx
                          ? '2px solid var(--primary)'
                          : '1px solid var(--line)',
                      background: 'var(--card)',
                      cursor: 'pointer',
                    }}
                  >
                    <SafeImage src={url} alt={`${mat.name} ${idx + 1}`} className="thumb-sm" />
                  </button>
                ))}
              </div>
            )}

            <div className="card stack-sm">
              <div className="between">
                <h2 className="title-md">Supplier profile</h2>
                {supplier.verification === 'verified' ? (
                  <span className="badge badge-emerald">
                    <BadgeCheck size={13} /> Verified
                  </span>
                ) : (
                  <span className="badge badge-amber">Pending verification</span>
                )}
              </div>
              <div className="title-lg">{supplier.name}</div>
              <div className="small muted row" style={{ gap: 6 }}>
                <MapPin size={15} /> {supplier.city}, {supplier.state} · {supplier.distanceKm} km away
              </div>
              <div className="small muted row" style={{ gap: 6 }}>
                <Star size={15} color="#B45309" /> {supplier.rating} rating ({supplier.reviews} reviews)
              </div>
              <div className="small muted row" style={{ gap: 6 }}>
                <Clock size={15} /> Avg response: {supplier.responseHrs} hrs
              </div>
              <div className="small muted row" style={{ gap: 6 }}>
                <Phone size={15} /> {supplier.phone}
              </div>
              <div className="xs muted">GSTIN: {supplier.gstin}</div>
            </div>
          </div>

          <div className="col-7 stack">
            <div className="card card-lg stack">
              <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                <div className="stack-sm" style={{ gap: 4 }}>
                  <span className="badge badge-primary" style={{ width: 'fit-content' }}>
                    {mat.qualityGrade}
                  </span>
                  <h1 className="headline-lg">{mat.name}</h1>
                  <p className="muted">{mat.spec}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="xs muted">Direct mill price</div>
                  <div className="headline-lg tabular" style={{ color: 'var(--primary)' }}>
                    {formatINR(mat.pricePerKg)}/kg
                  </div>
                </div>
              </div>

              <p className="muted">{mat.description}</p>

              <div className="box-subtle stack-sm">
                <div className="row" style={{ gap: 8 }}>
                  <ShieldCheck size={18} color="#0E9F6E" />
                  <span className="title-md">Quality & specifications</span>
                </div>
                <div className="grid grid-2" style={{ gap: 12 }}>
                  <div>
                    <div className="xs muted">Available stock</div>
                    <div className="small tabular" style={{ fontWeight: 700 }}>
                      {mat.stockKg} kg
                    </div>
                  </div>
                  <div>
                    <div className="xs muted">Minimum order (MOQ)</div>
                    <div className="small tabular" style={{ fontWeight: 700 }}>
                      {mat.moqKg} kg
                    </div>
                  </div>
                  <div>
                    <div className="xs muted">Lead time</div>
                    <div className="small tabular" style={{ fontWeight: 700 }}>
                      {mat.leadTimeDays} day(s)
                    </div>
                  </div>
                  <div>
                    <div className="xs muted">Verified documents</div>
                    <div className="small" style={{ fontWeight: 700 }}>
                      {supplier.documents}
                    </div>
                  </div>
                </div>
                <div className="row-wrap" style={{ paddingTop: 6, gap: 8 }}>
                  {mat.certifications.map((c) => (
                    <span key={c} className="badge badge-emerald">
                      <BadgeCheck size={12} /> {c}
                    </span>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="stack">
                <div className="grid grid-2" style={{ gap: 14 }}>
                  <label className="field">
                    <span className="field-label">Order quantity (kg)</span>
                    <input
                      type="number"
                      min={1}
                      className="input tabular"
                      value={qty}
                      onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                    />
                  </label>
                  <div className="field">
                    <span className="field-label">Estimated total</span>
                    <div
                      className="input tabular"
                      style={{ background: 'var(--bg)', fontWeight: 700, color: 'var(--primary)' }}
                    >
                      {formatINR(total)}
                    </div>
                  </div>
                </div>

                <label className="field">
                  <span className="field-label">Note to supplier</span>
                  <textarea
                    rows={3}
                    className="textarea"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </label>

                {belowMoq && (
                  <div className="badge badge-amber" style={{ width: 'fit-content', padding: '7px 14px' }}>
                    <AlertTriangle size={14} /> Minimum order is {mat.moqKg} kg. Increase quantity or join a group buy.
                  </div>
                )}

                <div className="row-wrap">
                  <button
                    type="submit"
                    disabled={belowMoq}
                    className="btn btn-primary btn-lg"
                    style={{ flex: 1 }}
                  >
                    <Send size={16} /> Send purchase request
                  </button>
                  <Link to="/group-buy" className="btn btn-tint btn-lg">
                    <Users size={16} /> Group Buy
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </section>
      </BuyerShell>
    </PageMotion>
  )
}
