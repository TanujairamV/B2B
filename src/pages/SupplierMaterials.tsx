import { useState } from 'react'
import { BadgeCheck, Factory, Minus, Plus, Trash2 } from 'lucide-react'
import { CATEGORIES, formatINR } from '../data'
import type { CategoryId } from '../data'
import { useApp } from '../context'
import { EmptyState, PageMotion, SafeImage, SidebarShell } from '../components/UI'

export default function SupplierMaterials() {
  const { state, addMaterial, updateMaterialStock, deleteMaterial } = useApp()
  const supplier = state.suppliers.find((s) => s.id === state.activeSupplierId) ?? state.suppliers[0]
  const myMaterials = state.materials.filter((m) => m.supplierId === supplier.id)

  const [name, setName] = useState('')
  const [category, setCategory] = useState<CategoryId>('textile')
  const [spec, setSpec] = useState('')
  const [pricePerKg, setPricePerKg] = useState(310)
  const [stockKg, setStockKg] = useState(500)
  const [moqKg, setMoqKg] = useState(25)
  const [qualityGrade, setQualityGrade] = useState('A Grade')
  const [leadTimeDays, setLeadTimeDays] = useState(2)
  const [imageUrl, setImageUrl] = useState('')
  const [description, setDescription] = useState('')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !spec.trim()) return
    addMaterial({
      name,
      category,
      spec,
      pricePerKg,
      stockKg,
      moqKg,
      qualityGrade,
      leadTimeDays,
      imageUrl,
      description,
    })
    setName('')
    setSpec('')
    setDescription('')
    setImageUrl('')
  }

  return (
    <PageMotion>
      <SidebarShell portal="supplier">
        <section className="card between" style={{ flexWrap: 'wrap', gap: 16 }}>
          <div className="row" style={{ gap: 14 }}>
            <span
              className="icon-tile"
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: 'var(--primary-soft)',
                color: 'var(--primary)',
              }}
            >
              <Factory size={26} />
            </span>
            <div className="stack-sm" style={{ gap: 2 }}>
              <div className="row" style={{ gap: 8 }}>
                <h1 className="headline-md">{supplier.name}</h1>
                {supplier.verification === 'verified' ? (
                  <span className="badge badge-emerald">
                    <BadgeCheck size={13} /> Verified
                  </span>
                ) : (
                  <span className="badge badge-amber">Pending verification</span>
                )}
              </div>
              <p className="small muted">
                {supplier.city}, {supplier.state} · GSTIN {supplier.gstin}
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span className="xs muted" style={{ display: 'block' }}>
              Active listings
            </span>
            <span className="title-lg tabular">{myMaterials.length} materials</span>
          </div>
        </section>

        <div className="grid-12">
          <section className="col-7 stack">
            <h2 className="headline-md">Published materials</h2>
            {myMaterials.length === 0 ? (
              <EmptyState
                title="No materials listed"
                description="Use the form to publish your first raw material listing."
              />
            ) : (
              myMaterials.map((mat) => (
                <article
                  key={mat.id}
                  className="card between"
                  style={{ flexWrap: 'wrap', gap: 14 }}
                >
                  <div className="row" style={{ gap: 14 }}>
                    <SafeImage src={mat.imageUrl} alt={mat.name} className="thumb-sm" />
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <h3 className="title-md">{mat.name}</h3>
                      <span className="small muted">{mat.spec}</span>
                      <span className="small tabular" style={{ fontWeight: 700, color: 'var(--primary)' }}>
                        {formatINR(mat.pricePerKg)}/kg · MOQ {mat.moqKg} kg
                      </span>
                    </div>
                  </div>

                  <div className="row" style={{ gap: 8 }}>
                    <div className="box-subtle row" style={{ padding: '4px 8px', gap: 8, borderRadius: 999 }}>
                      <button
                        type="button"
                        className="btn btn-icon"
                        style={{ width: 28, height: 28 }}
                        onClick={() => updateMaterialStock(mat.id, -50)}
                        aria-label="Decrease stock"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="small tabular" style={{ fontWeight: 700, minWidth: 64, textAlign: 'center' }}>
                        {mat.stockKg} kg
                      </span>
                      <button
                        type="button"
                        className="btn btn-icon"
                        style={{ width: 28, height: 28 }}
                        onClick={() => updateMaterialStock(mat.id, 50)}
                        aria-label="Increase stock"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="btn btn-danger btn-icon"
                      onClick={() => deleteMaterial(mat.id)}
                      aria-label="Delete listing"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </article>
              ))
            )}
          </section>

          <aside className="col-5">
            <form onSubmit={handleAdd} className="card card-lg stack">
              <div className="row" style={{ gap: 8 }}>
                <Plus size={18} color="#5B4BE8" />
                <h2 className="title-lg">Add material</h2>
              </div>

              <label className="field">
                <span className="field-label">Material name</span>
                <input
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Organic bamboo jersey"
                  required
                />
              </label>

              <div className="grid grid-2" style={{ gap: 12 }}>
                <label className="field">
                  <span className="field-label">Category</span>
                  <select
                    className="select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CategoryId)}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.short}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span className="field-label">Quality grade</span>
                  <input
                    className="input"
                    value={qualityGrade}
                    onChange={(e) => setQualityGrade(e.target.value)}
                    placeholder="A+ Export Grade"
                  />
                </label>
              </div>

              <label className="field">
                <span className="field-label">Specification</span>
                <input
                  className="input"
                  value={spec}
                  onChange={(e) => setSpec(e.target.value)}
                  placeholder="e.g. 200 GSM · Natural White"
                  required
                />
              </label>

              <div className="grid grid-3" style={{ gap: 10 }}>
                <label className="field">
                  <span className="field-label">₹/kg</span>
                  <input
                    type="number"
                    min={1}
                    className="input tabular"
                    value={pricePerKg}
                    onChange={(e) => setPricePerKg(Number(e.target.value) || 1)}
                    required
                  />
                </label>
                <label className="field">
                  <span className="field-label">Stock kg</span>
                  <input
                    type="number"
                    min={1}
                    className="input tabular"
                    value={stockKg}
                    onChange={(e) => setStockKg(Number(e.target.value) || 1)}
                    required
                  />
                </label>
                <label className="field">
                  <span className="field-label">MOQ kg</span>
                  <input
                    type="number"
                    min={1}
                    className="input tabular"
                    value={moqKg}
                    onChange={(e) => setMoqKg(Number(e.target.value) || 1)}
                    required
                  />
                </label>
              </div>

              <div className="grid grid-2" style={{ gap: 12 }}>
                <label className="field">
                  <span className="field-label">Lead time (days)</span>
                  <input
                    type="number"
                    min={1}
                    className="input tabular"
                    value={leadTimeDays}
                    onChange={(e) => setLeadTimeDays(Number(e.target.value) || 1)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">Image URL (optional)</span>
                  <input
                    className="input"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                  />
                </label>
              </div>

              <label className="field">
                <span className="field-label">Description</span>
                <textarea
                  rows={2}
                  className="textarea"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Packing details, testing notes, dispatch cluster..."
                />
              </label>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                Publish material
              </button>
            </form>
          </aside>
        </div>
      </SidebarShell>
    </PageMotion>
  )
}
