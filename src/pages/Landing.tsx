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
  Store,
  Truck,
} from 'lucide-react'
import { CATEGORIES, formatINR } from '../data'
import type { CategoryId } from '../data'
import { useApp } from '../context'
import { BrandLogo, PageMotion, SafeImage } from '../components/UI'

const categoryIcon = (id: CategoryId) => {
  if (id === 'textile') return <Shirt size={22} />
  if (id === 'food') return <ShoppingBasket size={22} />
  if (id === 'furniture') return <Armchair size={22} />
  if (id === 'construction') return <Hammer size={22} />
  return <Bolt size={22} />
}

export default function Landing() {
  const { state, setRole, setSearch } = useApp()
  const navigate = useNavigate()
  const benchmark = state.materials.find((m) => m.id === 'mat-cotton-kovai') ?? state.materials[0]

  const openCategory = (id: CategoryId) => {
    setRole('buyer')
    setSearch('', id, 50)
    navigate('/materials')
  }

  return (
    <PageMotion>
      <div className="app-page">
        <div className="topbar-wrap">
          <div className="container">
            <header className="topbar">
              <BrandLogo />
              <nav className="nav-pills" aria-label="Landing navigation">
                <a href="#categories" className="nav-pill">
                  Categories
                </a>
                <a href="#how-it-works" className="nav-pill">
                  How it works
                </a>
                <Link to="/buyer" className="nav-pill" onClick={() => setRole('buyer')}>
                  Marketplace
                </Link>
              </nav>
              <div className="topbar-actions">
                <Link to="/auth" className="btn btn-secondary btn-sm">
                  Login
                </Link>
                <Link
                  to="/supplier/materials"
                  className="btn btn-tint btn-sm"
                  onClick={() => setRole('supplier')}
                >
                  Sell materials
                </Link>
                <Link
                  to="/buyer"
                  className="btn btn-primary btn-sm"
                  onClick={() => setRole('buyer')}
                >
                  Find materials
                </Link>
              </div>
            </header>
          </div>
        </div>

        <main className="container main-stack" style={{ gap: 48 }}>
          <section className="hero">
            <div className="hero-glow-v" />
            <div className="hero-glow-m" />
            <div className="hero-inner grid-12" style={{ alignItems: 'center', gap: 32 }}>
              <div className="col-7 stack-lg">
                <span className="badge badge-primary" style={{ width: 'fit-content', padding: '6px 14px', fontSize: 13 }}>
                  <BadgeCheck size={15} /> Direct Mill & Manufacturer Network
                </span>
                <h1 className="display-lg">
                  Find the right materials. Connect directly with suppliers.
                </h1>
                <p className="muted" style={{ fontSize: 18, maxWidth: 540 }}>
                  Compare price, quality and stock across verified Indian mills and manufacturers. No middlemen.
                </p>
                <div className="row-wrap">
                  <Link
                    to="/buyer"
                    className="btn btn-primary btn-lg"
                    onClick={() => setRole('buyer')}
                  >
                    <Search size={18} /> Find materials
                  </Link>
                  <Link
                    to="/supplier/materials"
                    className="btn btn-secondary btn-lg"
                    onClick={() => setRole('supplier')}
                  >
                    <Store size={18} /> Sell materials
                  </Link>
                  <Link to="/auth" className="btn btn-tint btn-lg">
                    Login
                  </Link>
                </div>
              </div>

              <div className="col-5">
                <div className="card stack">
                  <div className="between">
                    <span className="small muted" style={{ fontWeight: 600 }}>
                      Live Benchmark · 50 kg
                    </span>
                    <span className="badge badge-emerald">
                      <BadgeCheck size={13} /> Verified Stock
                    </span>
                  </div>
                  <div className="row" style={{ gap: 14 }}>
                    <SafeImage
                      src={benchmark.imageUrl}
                      alt={benchmark.name}
                      className="thumb-sm"
                    />
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="title-md">{benchmark.name}</span>
                      <span className="small muted">{benchmark.spec}</span>
                      <span className="xs" style={{ color: 'var(--emerald)', fontWeight: 600 }}>
                        Kovai Textile Mills · 12 km away
                      </span>
                    </div>
                  </div>
                  <div className="box-subtle between">
                    <div>
                      <div className="xs muted" style={{ fontWeight: 600 }}>
                        Unit price
                      </div>
                      <div className="headline-md tabular">
                        {formatINR(benchmark.pricePerKg)}/kg
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="xs muted" style={{ fontWeight: 600 }}>
                        50 kg total
                      </div>
                      <div className="headline-md tabular" style={{ color: 'var(--primary)' }}>
                        {formatINR(benchmark.pricePerKg * 50)}
                      </div>
                    </div>
                  </div>
                  <Link
                    to="/compare"
                    className="btn btn-primary btn-block"
                    onClick={() => {
                      setRole('buyer')
                      setSearch('Cotton fabric', 'textile', 50)
                    }}
                  >
                    Compare suppliers <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section id="categories" className="stack">
            <div className="between">
              <h2 className="headline-md">Browse by industry</h2>
              <Link to="/materials" className="small" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                View all materials
              </Link>
            </div>
            <div className="grid grid-5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => openCategory(cat.id)}
                  className="card card-sm card-interactive stack-sm"
                  style={{ textAlign: 'left', cursor: 'pointer' }}
                >
                  <span
                    className="icon-tile"
                    style={{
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
                    {categoryIcon(cat.id)}
                  </span>
                  <span className="title-md" style={{ fontSize: 16 }}>
                    {cat.name}
                  </span>
                  <span className="xs muted">{cat.subtitle}</span>
                </button>
              ))}
            </div>
          </section>

          <section id="how-it-works" className="stack">
            <h2 className="headline-md">How B2B works</h2>
            <div className="grid grid-3">
              {[
                {
                  step: '01',
                  title: 'Search & compare',
                  text: 'Enter your material and quantity in kg to compare nearby verified suppliers on price, GSM quality, stock and MOQ.',
                  icon: <Search size={20} />,
                },
                {
                  step: '02',
                  title: 'Request & quote',
                  text: 'Send a direct purchase request. Suppliers reply with transparent ₹ quotations including delivery terms and dates.',
                  icon: <BadgeCheck size={20} />,
                },
                {
                  step: '03',
                  title: 'Accept & track',
                  text: 'Accept the best quote in one click and track every step from mill packing to warehouse delivery.',
                  icon: <Truck size={20} />,
                },
              ].map((item) => (
                <div key={item.step} className="card stack-sm">
                  <div className="between">
                    <span
                      className="icon-tile"
                      style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}
                    >
                      {item.icon}
                    </span>
                    <span className="badge badge-neutral tabular">Step {item.step}</span>
                  </div>
                  <h3 className="title-lg">{item.title}</h3>
                  <p className="small muted">{item.text}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="container between" style={{ flexWrap: 'wrap' }}>
            <span className="small muted">B2B: Connecting small businesses directly to suppliers.</span>
            <div className="row">
              <Link to="/buyer" className="small muted" style={{ fontWeight: 600 }}>
                Buyer Home
              </Link>
              <Link to="/supplier/materials" className="small muted" style={{ fontWeight: 600 }}>
                Supplier Portal
              </Link>
              <Link to="/admin" className="small muted" style={{ fontWeight: 600 }}>
                Admin Console
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </PageMotion>
  )
}
