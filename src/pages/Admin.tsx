import { BadgeCheck, CheckCircle2, ShieldAlert, Users } from 'lucide-react'
import { useApp } from '../context'
import { PageMotion, SafeImage, SidebarShell } from '../components/UI'

export default function Admin() {
  const { state, setSupplierVerification, resolveComplaint, toggleUserSuspend } = useApp()

  const pendingSuppliers = state.suppliers.filter((s) => s.verification === 'pending')
  const openComplaints = state.complaints.filter((c) => c.status === 'open')

  return (
    <PageMotion>
      <SidebarShell portal="admin">
        <section className="stack-sm">
          <h1 className="headline-lg">Marketplace governance</h1>
          <p className="muted">
            Verify supplier documents, resolve buyer complaints, and manage user accounts.
          </p>
        </section>

        <section className="grid grid-3">
          <div className="card row" style={{ gap: 14 }}>
            <span
              className="icon-tile"
              style={{ background: 'var(--amber-soft)', color: 'var(--amber)' }}
            >
              <BadgeCheck size={22} />
            </span>
            <div>
              <div className="xs muted" style={{ fontWeight: 600 }}>
                Pending suppliers
              </div>
              <div className="headline-md tabular">{pendingSuppliers.length}</div>
            </div>
          </div>
          <div className="card row" style={{ gap: 14 }}>
            <span
              className="icon-tile"
              style={{ background: 'var(--error-soft)', color: 'var(--error)' }}
            >
              <ShieldAlert size={22} />
            </span>
            <div>
              <div className="xs muted" style={{ fontWeight: 600 }}>
                Open complaints
              </div>
              <div className="headline-md tabular">{openComplaints.length}</div>
            </div>
          </div>
          <div className="card row" style={{ gap: 14 }}>
            <span
              className="icon-tile"
              style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}
            >
              <Users size={22} />
            </span>
            <div>
              <div className="xs muted" style={{ fontWeight: 600 }}>
                Total accounts
              </div>
              <div className="headline-md tabular">{state.users.length}</div>
            </div>
          </div>
        </section>

        <section className="card card-lg stack">
          <div className="between" style={{ flexWrap: 'wrap' }}>
            <h2 className="title-lg">Supplier verification</h2>
            <span className="badge badge-amber tabular">{pendingSuppliers.length} pending</span>
          </div>
          <div className="list-divide">
            {state.suppliers.map((sup) => (
              <div
                key={sup.id}
                className="between"
                style={{ flexWrap: 'wrap', gap: 14 }}
              >
                <div className="stack-sm" style={{ gap: 2 }}>
                  <div className="row" style={{ gap: 8 }}>
                    <h3 className="title-md">{sup.name}</h3>
                    <span
                      className={`badge ${
                        sup.verification === 'verified'
                          ? 'badge-emerald'
                          : sup.verification === 'rejected'
                            ? 'badge-error'
                            : 'badge-amber'
                      }`}
                    >
                      {sup.verification}
                    </span>
                  </div>
                  <p className="small muted">
                    {sup.city}, {sup.state} · {sup.documents}
                  </p>
                </div>

                <div className="row" style={{ gap: 8 }}>
                  {sup.verification !== 'verified' && (
                    <button
                      type="button"
                      className="btn btn-emerald btn-sm"
                      onClick={() => setSupplierVerification(sup.id, 'verified')}
                    >
                      Approve
                    </button>
                  )}
                  {sup.verification !== 'rejected' && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => setSupplierVerification(sup.id, 'rejected')}
                    >
                      Reject
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid-12">
          <div className="col-6 card card-lg stack">
            <h2 className="title-lg">Complaints list</h2>
            <div className="list-divide">
              {state.complaints.map((c) => (
                <div key={c.id} className="stack-sm">
                  <div className="between" style={{ alignItems: 'flex-start', gap: 12 }}>
                    <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
                      {c.photoUrl && (
                        <SafeImage src={c.photoUrl} alt={c.issueType} className="thumb-sm" />
                      )}
                      <div className="stack-sm" style={{ gap: 2 }}>
                        <h3 className="title-md">
                          Order #{c.orderId} · {c.issueType}
                        </h3>
                        <span className="xs muted">
                          {c.buyerName} vs {c.supplierName}
                        </span>
                        <p className="small muted">{c.description}</p>
                      </div>
                    </div>
                    <span
                      className={`badge ${
                        c.status === 'resolved' ? 'badge-emerald' : 'badge-amber'
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                  {c.status === 'open' && (
                    <button
                      type="button"
                      className="btn btn-tint btn-sm"
                      style={{ width: 'fit-content' }}
                      onClick={() => resolveComplaint(c.id)}
                    >
                      <CheckCircle2 size={14} /> Mark resolved
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="col-6 card card-lg stack">
            <h2 className="title-lg">Users list</h2>
            <div className="list-divide">
              {state.users.map((u) => (
                <div key={u.id} className="between" style={{ flexWrap: 'wrap', gap: 12 }}>
                  <div className="stack-sm" style={{ gap: 2 }}>
                    <div className="row" style={{ gap: 8 }}>
                      <h3 className="title-md">{u.name}</h3>
                      {u.suspended && <span className="badge badge-error">Suspended</span>}
                    </div>
                    <span className="small muted">
                      {u.role} · {u.city} · {u.phone}
                    </span>
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${u.suspended ? 'btn-emerald' : 'btn-danger'}`}
                    onClick={() => toggleUserSuspend(u.id)}
                  >
                    {u.suspended ? 'Restore' : 'Suspend'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SidebarShell>
    </PageMotion>
  )
}
