import { useState } from 'react'
import { ImagePlus, Send, Trash2 } from 'lucide-react'
import { formatINR } from '../data'
import { useApp } from '../context'
import { BuyerShell, PageMotion, SafeImage } from '../components/UI'

const ISSUES = [
  'Weave defect',
  'GSM mismatch',
  'Weight shortage (kg)',
  'Transit damage',
  'Delayed delivery',
]

export default function ReportProblem() {
  const { state, submitComplaint } = useApp()
  const [orderId, setOrderId] = useState(state.orders[0]?.id ?? 'B2B-912')
  const [issueType, setIssueType] = useState(ISSUES[0])
  const [description, setDescription] = useState('')
  const [photoPreview, setPhotoPreview] = useState('')

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoPreview(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!description.trim()) return
    submitComplaint(orderId, issueType, description, photoPreview)
    setDescription('')
    setPhotoPreview('')
  }

  return (
    <PageMotion>
      <BuyerShell>
        <div className="stack-lg" style={{ maxWidth: 820, margin: '0 auto', width: '100%' }}>
          <section className="stack-sm">
            <h1 className="headline-lg">Report a problem</h1>
            <p className="muted">
              Submit a quality, weight, or delivery issue for an active order. Our resolution team responds within 24 hours.
            </p>
          </section>

          <form onSubmit={handleSubmit} className="card card-lg stack">
            <label className="field">
              <span className="field-label">Select order</span>
              <select
                className="select"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
              >
                {state.orders.map((o) => (
                  <option key={o.id} value={o.id}>
                    Order #{o.id} — {o.supplierName} ({o.materialName}, {o.quantityKg} kg — {formatINR(o.total)})
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span className="field-label">Issue type</span>
              <select
                className="select"
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
              >
                {ISSUES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span className="field-label">Describe issue</span>
              <textarea
                rows={4}
                className="textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe GSM mismatch, weave defect, shortage in kg, or transit damage..."
                required
              />
            </label>

            <div className="field">
              <span className="field-label">Upload photo evidence</span>
              <div className="upload-zone">
                {photoPreview ? (
                  <div className="stack-sm" style={{ alignItems: 'flex-start' }}>
                    <SafeImage
                      src={photoPreview}
                      alt="Complaint preview"
                      className="thumb-sm"
                      />
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => setPhotoPreview('')}
                    >
                      <Trash2 size={14} /> Remove photo
                    </button>
                  </div>
                ) : (
                  <div
                    className="icon-tile"
                    style={{
                      width: 64,
                      height: 64,
                      background: 'var(--primary-soft)',
                      color: 'var(--primary)',
                    }}
                  >
                    <ImagePlus size={26} />
                  </div>
                )}

                <div className="stack-sm" style={{ flex: 1, minWidth: 200 }}>
                  <span className="small" style={{ fontWeight: 600 }}>
                    Attach a clear photo of the fabric, scale reading, or packaging
                  </span>
                  <span className="xs muted">
                    PNG, JPG or WEBP. Preview appears instantly before submitting.
                  </span>
                  <label className="btn btn-secondary btn-sm" style={{ width: 'fit-content' }}>
                    Choose photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFile}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg">
              <Send size={16} /> Submit complaint
            </button>
          </form>

          <section className="card stack">
            <h2 className="title-lg">Your submitted complaints</h2>
            {state.complaints.length === 0 ? (
              <p className="small muted">No complaints submitted yet.</p>
            ) : (
              <div className="list-divide">
                {state.complaints.map((c) => (
                  <div key={c.id} className="between" style={{ flexWrap: 'wrap', alignItems: 'flex-start' }}>
                    <div className="row" style={{ gap: 14, alignItems: 'flex-start' }}>
                      {c.photoUrl && (
                        <SafeImage src={c.photoUrl} alt={c.issueType} className="thumb-sm" />
                      )}
                      <div className="stack-sm" style={{ gap: 2 }}>
                        <span className="title-md">
                          Order #{c.orderId} · {c.issueType}
                        </span>
                        <span className="xs muted">
                          {c.supplierName} · {c.createdAt}
                        </span>
                        <p className="small muted">{c.description}</p>
                      </div>
                    </div>
                    <span
                      className={`badge ${
                        c.status === 'resolved' ? 'badge-emerald' : 'badge-amber'
                      }`}
                    >
                      {c.status === 'resolved' ? 'Resolved' : 'Open'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </BuyerShell>
    </PageMotion>
  )
}
