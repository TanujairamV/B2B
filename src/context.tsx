import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { INITIAL_STATE } from './data'
import type {
  AppState,
  CategoryId,
  Material,
  OrderStatus,
  Role,
  ToastItem,
  VerificationStatus,
} from './data'

const STORAGE_KEY = 'b2b_marketplace_demo_v1'

interface NewMaterialInput {
  name: string
  category: CategoryId
  spec: string
  pricePerKg: number
  stockKg: number
  moqKg: number
  qualityGrade: string
  leadTimeDays: number
  imageUrl: string
  description: string
}

interface AppContextValue {
  state: AppState
  toasts: ToastItem[]
  notify: (message: string, tone?: ToastItem['tone']) => void
  dismissToast: (id: string) => void
  setRole: (role: Role) => void
  signInAs: (role: Role, name: string) => void
  setSearch: (query: string, category?: CategoryId | 'all', qtyKg?: number) => void
  setActiveQtyKg: (qtyKg: number) => void
  createRequest: (materialId: string, quantityKg: number, note: string) => string
  sendQuotation: (
    requestId: string,
    pricePerKg: number,
    deliveryCharge: number,
    deliveryDate: string,
  ) => void
  acceptQuotation: (quotationId: string) => string | null
  declineQuotation: (quotationId: string) => void
  advanceOrderStatus: (orderId: string) => void
  joinGroupPool: (poolId: string, quantityKg: number) => void
  createGroupPool: (materialId: string, targetKg: number, bulkPricePerKg: number) => void
  submitComplaint: (
    orderId: string,
    issueType: string,
    description: string,
    photoUrl: string,
  ) => void
  resolveComplaint: (complaintId: string) => void
  addMaterial: (input: NewMaterialInput) => void
  updateMaterialStock: (materialId: string, deltaKg: number) => void
  deleteMaterial: (materialId: string) => void
  setSupplierVerification: (supplierId: string, status: VerificationStatus) => void
  toggleUserSuspend: (userId: string) => void
  resetDemo: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return INITIAL_STATE
    const parsed = JSON.parse(raw) as Partial<AppState>
    return {
      ...INITIAL_STATE,
      ...parsed,
    }
  } catch {
    return INITIAL_STATE
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState)
  const [toasts, setToasts] = useState<ToastItem[]>([])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      return
    }
  }, [state])

  const notify = (message: string, tone: ToastItem['tone'] = 'emerald') => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id))
    }, 3200)
  }

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }

  const setRole = (role: Role) => {
    setState((prev) => ({ ...prev, role }))
  }

  const signInAs = (role: Role, name: string) => {
    const clean = name.trim()
    setState((prev) => ({
      ...prev,
      role,
      activeUserName:
        clean ||
        (role === 'supplier'
          ? 'Kovai Textile Mills'
          : role === 'admin'
            ? 'B2B Trust & Safety'
            : 'Tiruppur Knitwear Exports'),
    }))
    notify(`Signed in as ${role}`)
  }

  const setSearch = (query: string, category?: CategoryId | 'all', qtyKg?: number) => {
    setState((prev) => ({
      ...prev,
      searchQuery: query,
      activeCategory: category ?? prev.activeCategory,
      activeQtyKg: qtyKg && qtyKg > 0 ? qtyKg : prev.activeQtyKg,
    }))
  }

  const setActiveQtyKg = (qtyKg: number) => {
    const safe = Math.max(1, Math.round(qtyKg || 1))
    setState((prev) => ({ ...prev, activeQtyKg: safe }))
  }

  const createRequest = (materialId: string, quantityKg: number, note: string) => {
    const material = state.materials.find((m) => m.id === materialId)
    const supplier = state.suppliers.find((s) => s.id === material?.supplierId)
    const id = `REQ-${Math.floor(500 + Math.random() * 499)}`
    if (!material || !supplier) return id
    setState((prev) => ({
      ...prev,
      requests: [
        {
          id,
          buyerName: prev.activeUserName || 'Tiruppur Knitwear Exports',
          buyerCity: 'Tiruppur',
          distanceKm: supplier.distanceKm,
          materialId: material.id,
          materialName: material.name,
          spec: material.spec,
          supplierId: supplier.id,
          supplierName: supplier.name,
          quantityKg,
          targetPricePerKg: material.pricePerKg,
          note: note.trim() || 'Standard mill packing with GST invoice.',
          status: 'open',
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.requests,
      ],
    }))
    notify(`Purchase request ${id} sent to ${supplier.name}`)
    return id
  }

  const sendQuotation = (
    requestId: string,
    pricePerKg: number,
    deliveryCharge: number,
    deliveryDate: string,
  ) => {
    const req = state.requests.find((r) => r.id === requestId)
    if (!req) return
    const id = `QT-${Math.floor(2100 + Math.random() * 899)}`
    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((r) =>
        r.id === requestId ? { ...r, status: 'quoted' } : r,
      ),
      quotations: [
        {
          id,
          requestId: req.id,
          materialName: req.materialName,
          spec: req.spec,
          supplierId: req.supplierId,
          supplierName: req.supplierName,
          buyerName: req.buyerName,
          quantityKg: req.quantityKg,
          pricePerKg,
          deliveryCharge,
          deliveryDate,
          validHours: 48,
          distanceKm: req.distanceKm,
          status: 'pending',
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.quotations,
      ],
    }))
    notify(`Quotation ${id} sent to ${req.buyerName}`)
  }

  const acceptQuotation = (quotationId: string) => {
    const quote = state.quotations.find((q) => q.id === quotationId)
    if (!quote || quote.status !== 'pending') return null
    const orderId = `B2B-${Math.floor(920 + Math.random() * 79)}`
    const total = quote.quantityKg * quote.pricePerKg + quote.deliveryCharge
    setState((prev) => ({
      ...prev,
      quotations: prev.quotations.map((q) =>
        q.id === quotationId ? { ...q, status: 'accepted' } : q,
      ),
      orders: [
        {
          id: orderId,
          quotationId: quote.id,
          materialName: quote.materialName,
          spec: quote.spec,
          supplierId: quote.supplierId,
          supplierName: quote.supplierName,
          buyerName: quote.buyerName,
          quantityKg: quote.quantityKg,
          pricePerKg: quote.pricePerKg,
          deliveryCharge: quote.deliveryCharge,
          total,
          distanceKm: quote.distanceKm,
          eta: `Expected ${quote.deliveryDate}`,
          status: 'confirmed',
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.orders,
      ],
    }))
    notify(`Order #${orderId} confirmed with ${quote.supplierName}`)
    return orderId
  }

  const declineQuotation = (quotationId: string) => {
    setState((prev) => ({
      ...prev,
      quotations: prev.quotations.map((q) =>
        q.id === quotationId ? { ...q, status: 'declined' } : q,
      ),
    }))
    notify('Quotation declined', 'amber')
  }

  const advanceOrderStatus = (orderId: string) => {
    const nextMap: Record<OrderStatus, OrderStatus> = {
      confirmed: 'in_transit',
      in_transit: 'delivered',
      delivered: 'delivered',
    }
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => {
        if (o.id !== orderId) return o
        const next = nextMap[o.status]
        return {
          ...o,
          status: next,
          eta:
            next === 'in_transit'
              ? 'Out for delivery · arriving today'
              : next === 'delivered'
                ? 'Delivered & inspected'
                : o.eta,
        }
      }),
    }))
    notify(`Order #${orderId} status updated`)
  }

  const joinGroupPool = (poolId: string, quantityKg: number) => {
    const qty = Math.max(5, Math.round(quantityKg || 0))
    setState((prev) => ({
      ...prev,
      groupPools: prev.groupPools.map((p) => {
        if (p.id !== poolId) return p
        return {
          ...p,
          joinedKg: p.joinedKg + qty,
          participants: p.joinedByMeKg > 0 ? p.participants : p.participants + 1,
          joinedByMeKg: p.joinedByMeKg + qty,
        }
      }),
    }))
    notify(`Joined group pool with ${qty} kg`)
  }

  const createGroupPool = (materialId: string, targetKg: number, bulkPricePerKg: number) => {
    const mat = state.materials.find((m) => m.id === materialId)
    const sup = state.suppliers.find((s) => s.id === mat?.supplierId)
    if (!mat || !sup) return
    const id = `GP-${Math.floor(110 + Math.random() * 889)}`
    setState((prev) => ({
      ...prev,
      groupPools: [
        {
          id,
          materialId: mat.id,
          materialName: mat.name,
          spec: mat.spec,
          supplierId: sup.id,
          supplierName: sup.name,
          regularPricePerKg: mat.pricePerKg,
          bulkPricePerKg: Math.max(1, bulkPricePerKg),
          targetKg: Math.max(50, targetKg),
          joinedKg: prev.activeQtyKg,
          participants: 1,
          endsIn: '3 days',
          imageUrl: mat.imageUrl,
          joinedByMeKg: prev.activeQtyKg,
        },
        ...prev.groupPools,
      ],
    }))
    notify(`Started new group pool for ${mat.name}`)
  }

  const submitComplaint = (
    orderId: string,
    issueType: string,
    description: string,
    photoUrl: string,
  ) => {
    const order = state.orders.find((o) => o.id === orderId)
    const id = `CMP-${Math.floor(120 + Math.random() * 879)}`
    setState((prev) => ({
      ...prev,
      complaints: [
        {
          id,
          orderId,
          buyerName: prev.activeUserName || 'Tiruppur Knitwear Exports',
          supplierName: order?.supplierName ?? 'Supplier',
          issueType,
          description: description.trim(),
          photoUrl,
          status: 'open',
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.complaints,
      ],
    }))
    notify(`Complaint ${id} submitted to B2B Trust & Safety`, 'amber')
  }

  const resolveComplaint = (complaintId: string) => {
    setState((prev) => ({
      ...prev,
      complaints: prev.complaints.map((c) =>
        c.id === complaintId ? { ...c, status: 'resolved' } : c,
      ),
    }))
    notify(`Complaint ${complaintId} marked resolved`)
  }

  const addMaterial = (input: NewMaterialInput) => {
    const id = `mat-${Date.now()}`
    const mat: Material = {
      id,
      name: input.name.trim(),
      category: input.category,
      supplierId: state.activeSupplierId,
      spec: input.spec.trim(),
      pricePerKg: input.pricePerKg,
      stockKg: input.stockKg,
      moqKg: input.moqKg,
      qualityGrade: input.qualityGrade.trim() || 'A Grade',
      leadTimeDays: input.leadTimeDays || 2,
      imageUrl: input.imageUrl.trim(),
      gallery: [input.imageUrl.trim()],
      description: input.description.trim() || 'Direct mill supply with GST invoice.',
      certifications: ['Mill Tested', 'GST Invoice'],
    }
    setState((prev) => ({ ...prev, materials: [mat, ...prev.materials] }))
    notify(`${mat.name} published to B2B marketplace`)
  }

  const updateMaterialStock = (materialId: string, deltaKg: number) => {
    setState((prev) => ({
      ...prev,
      materials: prev.materials.map((m) =>
        m.id === materialId ? { ...m, stockKg: Math.max(0, m.stockKg + deltaKg) } : m,
      ),
    }))
  }

  const deleteMaterial = (materialId: string) => {
    setState((prev) => ({
      ...prev,
      materials: prev.materials.filter((m) => m.id !== materialId),
    }))
    notify('Material listing removed', 'amber')
  }

  const setSupplierVerification = (supplierId: string, status: VerificationStatus) => {
    setState((prev) => ({
      ...prev,
      suppliers: prev.suppliers.map((s) =>
        s.id === supplierId ? { ...s, verification: status } : s,
      ),
    }))
    notify(
      status === 'verified' ? 'Supplier approved and verified' : 'Supplier rejected',
      status === 'verified' ? 'emerald' : 'error',
    )
  }

  const toggleUserSuspend = (userId: string) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, suspended: !u.suspended } : u,
      ),
    }))
    notify('Account status updated', 'amber')
  }

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState(INITIAL_STATE)
    notify('Demo data reset to defaults')
  }

  return (
    <AppContext.Provider
      value={{
        state,
        toasts,
        notify,
        dismissToast,
        setRole,
        signInAs,
        setSearch,
        setActiveQtyKg,
        createRequest,
        sendQuotation,
        acceptQuotation,
        declineQuotation,
        advanceOrderStatus,
        joinGroupPool,
        createGroupPool,
        submitComplaint,
        resolveComplaint,
        addMaterial,
        updateMaterialStock,
        deleteMaterial,
        setSupplierVerification,
        toggleUserSuspend,
        resetDemo,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
