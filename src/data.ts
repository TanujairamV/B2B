export type Role = 'buyer' | 'supplier' | 'admin'

export type CategoryId =
  | 'textile'
  | 'food'
  | 'furniture'
  | 'construction'
  | 'electrical'

export type VerificationStatus = 'verified' | 'pending' | 'rejected'

export type OrderStatus = 'confirmed' | 'in_transit' | 'delivered'

export type RequestStatus = 'open' | 'quoted' | 'closed'

export type QuotationStatus = 'pending' | 'accepted' | 'declined'

export interface Category {
  id: CategoryId
  name: string
  short: string
  subtitle: string
  tone: 'primary' | 'emerald' | 'amber'
}

export interface Supplier {
  id: string
  name: string
  city: string
  state: string
  category: CategoryId
  distanceKm: number
  gstin: string
  rating: number
  reviews: number
  responseHrs: number
  verification: VerificationStatus
  documents: string
  phone: string
}

export interface Material {
  id: string
  name: string
  category: CategoryId
  supplierId: string
  spec: string
  gsm?: string
  pricePerKg: number
  stockKg: number
  moqKg: number
  qualityGrade: string
  leadTimeDays: number
  imageUrl: string
  gallery: string[]
  description: string
  certifications: string[]
}

export interface PurchaseRequest {
  id: string
  buyerName: string
  buyerCity: string
  distanceKm: number
  materialId: string
  materialName: string
  spec: string
  supplierId: string
  supplierName: string
  quantityKg: number
  targetPricePerKg: number
  note: string
  status: RequestStatus
  createdAt: string
}

export interface Quotation {
  id: string
  requestId: string
  materialName: string
  spec: string
  supplierId: string
  supplierName: string
  buyerName: string
  quantityKg: number
  pricePerKg: number
  deliveryCharge: number
  deliveryDate: string
  validHours: number
  distanceKm: number
  status: QuotationStatus
  createdAt: string
}

export interface Order {
  id: string
  quotationId: string
  materialName: string
  spec: string
  supplierId: string
  supplierName: string
  buyerName: string
  quantityKg: number
  pricePerKg: number
  deliveryCharge: number
  total: number
  distanceKm: number
  eta: string
  status: OrderStatus
  createdAt: string
}

export interface GroupPool {
  id: string
  materialId: string
  materialName: string
  spec: string
  supplierId: string
  supplierName: string
  regularPricePerKg: number
  bulkPricePerKg: number
  targetKg: number
  joinedKg: number
  participants: number
  endsIn: string
  imageUrl: string
  joinedByMeKg: number
}

export interface Complaint {
  id: string
  orderId: string
  buyerName: string
  supplierName: string
  issueType: string
  description: string
  photoUrl: string
  status: 'open' | 'resolved'
  createdAt: string
}

export interface UserAccount {
  id: string
  name: string
  role: Exclude<Role, 'admin'>
  city: string
  category: CategoryId
  phone: string
  suspended: boolean
}

export interface ToastItem {
  id: string
  message: string
  tone: 'emerald' | 'amber' | 'error'
}

export interface AppState {
  role: Role
  activeUserName: string
  activeSupplierId: string
  searchQuery: string
  activeCategory: CategoryId | 'all'
  activeQtyKg: number
  suppliers: Supplier[]
  materials: Material[]
  requests: PurchaseRequest[]
  quotations: Quotation[]
  orders: Order[]
  groupPools: GroupPool[]
  complaints: Complaint[]
  users: UserAccount[]
}

export const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400' viewBox='0 0 640 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23EEECFF'/%3E%3Cstop offset='100%25' stop-color='%23E6F7F1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='400' fill='url(%23g)'/%3E%3Ccircle cx='320' cy='180' r='44' fill='%235B4BE8' fill-opacity='0.14'/%3E%3Ctext x='320' y='190' text-anchor='middle' font-family='sans-serif' font-size='32' font-weight='700' fill='%235B4BE8'%3EB2B%3C/text%3E%3Ctext x='320' y='260' text-anchor='middle' font-family='sans-serif' font-size='16' font-weight='600' fill='%235C617A'%3ERaw Material Preview%3C/text%3E%3C/svg%3E"

export const formatINR = (amount: number): string =>
  `₹${Math.round(amount).toLocaleString('en-IN')}`

export const CATEGORIES: Category[] = [
  {
    id: 'textile',
    name: 'Textile and garments',
    short: 'Textile',
    subtitle: 'Cotton, polyester, yarn & denim',
    tone: 'primary',
  },
  {
    id: 'food',
    name: 'Grocery and food',
    short: 'Food',
    subtitle: 'Pulses, oils, grains & spices',
    tone: 'emerald',
  },
  {
    id: 'furniture',
    name: 'Furniture and wood',
    short: 'Wood',
    subtitle: 'Plywood, teak, foam & veneer',
    tone: 'amber',
  },
  {
    id: 'construction',
    name: 'Construction',
    short: 'Construction',
    subtitle: 'Steel bars, cement & sand',
    tone: 'primary',
  },
  {
    id: 'electrical',
    name: 'Electrical',
    short: 'Electrical',
    subtitle: 'Copper wire, PVC & conduits',
    tone: 'emerald',
  },
]

const IMG = {
  cotton:
    'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80',
  cottonRoll:
    'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80',
  cottonClose:
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
  yarn:
    'https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?auto=format&fit=crop&w=900&q=80',
  denim:
    'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80',
  polyester:
    'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80',
  food:
    'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80',
  wood:
    'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=900&q=80',
  steel:
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
  copper:
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
}

export const INITIAL_STATE: AppState = {
  role: 'buyer',
  activeUserName: 'Tiruppur Knitwear Exports',
  activeSupplierId: 'sup-kovai',
  searchQuery: 'Cotton fabric',
  activeCategory: 'all',
  activeQtyKg: 50,
  suppliers: [
    {
      id: 'sup-kovai',
      name: 'Kovai Textile Mills',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      category: 'textile',
      distanceKm: 12,
      gstin: '33AABCK4921M1Z',
      rating: 4.9,
      reviews: 128,
      responseHrs: 2,
      verification: 'verified',
      documents: 'GST, Mill License & OEKO-TEX Report',
      phone: '+91 98422 41102',
    },
    {
      id: 'sup-murugan',
      name: 'Sri Murugan Traders',
      city: 'Tiruppur',
      state: 'Tamil Nadu',
      category: 'textile',
      distanceKm: 18,
      gstin: '33AAECS8812R1Z',
      rating: 4.7,
      reviews: 94,
      responseHrs: 4,
      verification: 'verified',
      documents: 'GST & Udyam Registration',
      phone: '+91 98422 65219',
    },
    {
      id: 'sup-erode',
      name: 'Erode Fabric House',
      city: 'Erode',
      state: 'Tamil Nadu',
      category: 'textile',
      distanceKm: 65,
      gstin: '33AABFE1034K1Z',
      rating: 4.5,
      reviews: 61,
      responseHrs: 6,
      verification: 'pending',
      documents: 'GST & Mill License attached',
      phone: '+91 98422 90844',
    },
    {
      id: 'sup-kongu',
      name: 'Kongu Agro Foods',
      city: 'Pollachi',
      state: 'Tamil Nadu',
      category: 'food',
      distanceKm: 38,
      gstin: '33AACCK2290P1Z',
      rating: 4.8,
      reviews: 77,
      responseHrs: 3,
      verification: 'verified',
      documents: 'FSSAI & GST Certificate',
      phone: '+91 94430 12018',
    },
    {
      id: 'sup-salem',
      name: 'Salem Steel & Timber',
      city: 'Salem',
      state: 'Tamil Nadu',
      category: 'construction',
      distanceKm: 92,
      gstin: '33AADCS7719H1Z',
      rating: 4.6,
      reviews: 52,
      responseHrs: 5,
      verification: 'pending',
      documents: 'ISO 9001 certificate attached',
      phone: '+91 94431 77420',
    },
    {
      id: 'sup-madurai',
      name: 'Madurai Copper Works',
      city: 'Madurai',
      state: 'Tamil Nadu',
      category: 'electrical',
      distanceKm: 118,
      gstin: '33AABCM4402D1Z',
      rating: 4.8,
      reviews: 83,
      responseHrs: 4,
      verification: 'verified',
      documents: 'BIS & GST Certificate',
      phone: '+91 94421 33900',
    },
  ],
  materials: [
    {
      id: 'mat-cotton-kovai',
      name: 'Cotton fabric',
      category: 'textile',
      supplierId: 'sup-kovai',
      spec: '180 GSM · White Combed',
      gsm: '180 GSM',
      pricePerKg: 320,
      stockKg: 800,
      moqKg: 10,
      qualityGrade: 'A+ Export Grade',
      leadTimeDays: 1,
      imageUrl: IMG.cotton,
      gallery: [IMG.cotton, IMG.cottonRoll, IMG.cottonClose],
      description:
        '100% ring-spun combed cotton single jersey knitted fabric, bio-washed and pre-shrunk for consistent GSM across export garment runs.',
      certifications: ['OEKO-TEX 100', 'GOTS Certified', 'Shrinkage < 3%', 'GST Invoice'],
    },
    {
      id: 'mat-cotton-murugan',
      name: 'Cotton fabric',
      category: 'textile',
      supplierId: 'sup-murugan',
      spec: '180 GSM · White Combed',
      gsm: '180 GSM',
      pricePerKg: 335,
      stockKg: 450,
      moqKg: 25,
      qualityGrade: 'A Grade Mill Standard',
      leadTimeDays: 2,
      imageUrl: IMG.cottonRoll,
      gallery: [IMG.cottonRoll, IMG.cotton, IMG.cottonClose],
      description:
        'Compact combed cotton fabric suited for everyday knitwear, uniforms, and custom screen printing with tight shade matching.',
      certifications: ['ISO 9001', 'Shrinkage < 4%', 'GST Invoice'],
    },
    {
      id: 'mat-cotton-erode',
      name: 'Cotton fabric',
      category: 'textile',
      supplierId: 'sup-erode',
      spec: '180 GSM · White Combed',
      gsm: '180 GSM',
      pricePerKg: 305,
      stockKg: 2000,
      moqKg: 100,
      qualityGrade: 'Bulk Mill Lot',
      leadTimeDays: 3,
      imageUrl: IMG.cottonClose,
      gallery: [IMG.cottonClose, IMG.cotton, IMG.cottonRoll],
      description:
        'Direct loom-floor bulk cotton fabric priced for large orders. Minimum order quantity is 100 kg — combine via Group Purchase for smaller lots.',
      certifications: ['Bulk Mill Tested', 'GST Invoice'],
    },
    {
      id: 'mat-yarn-kovai',
      name: 'Combed cotton yarn 40s',
      category: 'textile',
      supplierId: 'sup-kovai',
      spec: '40s Count · Cone Packed',
      gsm: '40s Ne',
      pricePerKg: 275,
      stockKg: 1200,
      moqKg: 50,
      qualityGrade: 'A+ Hosiery Grade',
      leadTimeDays: 2,
      imageUrl: IMG.yarn,
      gallery: [IMG.yarn, IMG.cotton],
      description:
        'Low-hairiness 40s combed yarn spun from Shankar-6 cotton bales, wax-coated for high-speed circular knitting machines.',
      certifications: ['Uster Tested', 'GST Invoice'],
    },
    {
      id: 'mat-denim-murugan',
      name: 'Indigo twill denim',
      category: 'textile',
      supplierId: 'sup-murugan',
      spec: '310 GSM · Raw Indigo',
      gsm: '310 GSM',
      pricePerKg: 295,
      stockKg: 620,
      moqKg: 40,
      qualityGrade: 'A Grade',
      leadTimeDays: 3,
      imageUrl: IMG.denim,
      gallery: [IMG.denim, IMG.cottonClose],
      description:
        'Heavy-duty 3/1 right-hand twill indigo denim fabric suitable for jeans, workwear jackets, and structured tote bags.',
      certifications: ['Colorfast Grade 4', 'GST Invoice'],
    },
    {
      id: 'mat-poly-kovai',
      name: 'Polyester interlock',
      category: 'textile',
      supplierId: 'sup-kovai',
      spec: '150 GSM · Optic White',
      gsm: '150 GSM',
      pricePerKg: 210,
      stockKg: 950,
      moqKg: 25,
      qualityGrade: 'Sublimation Ready',
      leadTimeDays: 1,
      imageUrl: IMG.polyester,
      gallery: [IMG.polyester, IMG.cottonRoll],
      description:
        'Smooth quick-dry polyester interlock engineered for activewear, jerseys, and crisp dye-sublimation printing.',
      certifications: ['AZO Free', 'GST Invoice'],
    },
    {
      id: 'mat-rice-kongu',
      name: 'Sona Masoori rice',
      category: 'food',
      supplierId: 'sup-kongu',
      spec: 'Aged 12 mo · 25 kg Bags',
      pricePerKg: 58,
      stockKg: 5000,
      moqKg: 50,
      qualityGrade: 'Sortex Clean',
      leadTimeDays: 2,
      imageUrl: IMG.food,
      gallery: [IMG.food],
      description:
        'Naturally aged medium-grain rice cleaned with optical sortex machines for hotels, caterers, and wholesale grocers.',
      certifications: ['FSSAI Certified', 'GST Invoice'],
    },
    {
      id: 'mat-ply-salem',
      name: 'Marine plywood 18mm',
      category: 'furniture',
      supplierId: 'sup-salem',
      spec: 'BWP IS:710 · 8x4 ft',
      pricePerKg: 112,
      stockKg: 1800,
      moqKg: 100,
      qualityGrade: 'IS:710 Grade',
      leadTimeDays: 4,
      imageUrl: IMG.wood,
      gallery: [IMG.wood],
      description:
        'Boiling water proof marine-grade hardwood plywood bonded with phenolic resin for modular kitchens and commercial furniture.',
      certifications: ['IS:710 Tested', 'GST Invoice'],
    },
    {
      id: 'mat-steel-salem',
      name: 'TMT steel bar Fe550D',
      category: 'construction',
      supplierId: 'sup-salem',
      spec: '12 mm · 12 m Length',
      pricePerKg: 64,
      stockKg: 12000,
      moqKg: 250,
      qualityGrade: 'Primary Mill Grade',
      leadTimeDays: 2,
      imageUrl: IMG.steel,
      gallery: [IMG.steel],
      description:
        'High-ductility earthquake-resistant TMT reinforcement bars with uniform rib geometry and mill test certificates.',
      certifications: ['BIS IS:1786', 'ISO 9001'],
    },
    {
      id: 'mat-copper-madurai',
      name: 'Electrolytic copper wire',
      category: 'electrical',
      supplierId: 'sup-madurai',
      spec: '2.5 sq mm · 99.97% Pure',
      pricePerKg: 845,
      stockKg: 420,
      moqKg: 20,
      qualityGrade: 'BIS Grade',
      leadTimeDays: 2,
      imageUrl: IMG.copper,
      gallery: [IMG.copper],
      description:
        'High-conductivity annealed electrolytic copper winding and building wire supplied in tamper-sealed coils.',
      certifications: ['BIS IS:694', 'RoHS Compliant'],
    },
  ],
  requests: [
    {
      id: 'REQ-401',
      buyerName: 'Tiruppur Knitwear Exports',
      buyerCity: 'Tiruppur',
      distanceKm: 12,
      materialId: 'mat-cotton-kovai',
      materialName: 'Cotton fabric',
      spec: '180 GSM · White Combed',
      supplierId: 'sup-kovai',
      supplierName: 'Kovai Textile Mills',
      quantityKg: 50,
      targetPricePerKg: 320,
      note: 'Need single jersey roll packing with GST invoice.',
      status: 'open',
      createdAt: '2026-12-30',
    },
    {
      id: 'REQ-402',
      buyerName: 'Avinashi Apparel Co.',
      buyerCity: 'Avinashi',
      distanceKm: 24,
      materialId: 'mat-yarn-kovai',
      materialName: 'Combed cotton yarn 40s',
      spec: '40s Count · Cone Packed',
      supplierId: 'sup-kovai',
      supplierName: 'Kovai Textile Mills',
      quantityKg: 100,
      targetPricePerKg: 275,
      note: 'Urgent dispatch needed within 48 hours.',
      status: 'open',
      createdAt: '2026-12-29',
    },
  ],
  quotations: [
    {
      id: 'QT-2048',
      requestId: 'REQ-398',
      materialName: 'Cotton fabric',
      spec: '180 GSM · White Combed',
      supplierId: 'sup-kovai',
      supplierName: 'Kovai Textile Mills',
      buyerName: 'Tiruppur Knitwear Exports',
      quantityKg: 50,
      pricePerKg: 320,
      deliveryCharge: 0,
      deliveryDate: '2026-12-31',
      validHours: 48,
      distanceKm: 12,
      status: 'pending',
      createdAt: '2026-12-30',
    },
  ],
  orders: [
    {
      id: 'B2B-912',
      quotationId: 'QT-2031',
      materialName: 'Cotton fabric',
      spec: '180 GSM · White Combed',
      supplierId: 'sup-kovai',
      supplierName: 'Kovai Textile Mills',
      buyerName: 'Tiruppur Knitwear Exports',
      quantityKg: 50,
      pricePerKg: 320,
      deliveryCharge: 0,
      total: 16000,
      distanceKm: 12,
      eta: 'Today by 4:30 PM',
      status: 'in_transit',
      createdAt: '2026-12-29',
    },
    {
      id: 'B2B-884',
      quotationId: 'QT-1998',
      materialName: 'Cotton fabric',
      spec: '180 GSM · White Combed',
      supplierId: 'sup-murugan',
      supplierName: 'Sri Murugan Traders',
      buyerName: 'Tiruppur Knitwear Exports',
      quantityKg: 50,
      pricePerKg: 335,
      deliveryCharge: 0,
      total: 16750,
      distanceKm: 18,
      eta: 'Delivered Dec 26',
      status: 'delivered',
      createdAt: '2026-12-24',
    },
  ],
  groupPools: [
    {
      id: 'GP-101',
      materialId: 'mat-cotton-erode',
      materialName: 'Cotton fabric',
      spec: '180 GSM · White Combed',
      supplierId: 'sup-erode',
      supplierName: 'Erode Fabric House',
      regularPricePerKg: 320,
      bulkPricePerKg: 288,
      targetKg: 200,
      joinedKg: 145,
      participants: 4,
      endsIn: '18 hours',
      imageUrl: IMG.cotton,
      joinedByMeKg: 0,
    },
    {
      id: 'GP-102',
      materialId: 'mat-yarn-kovai',
      materialName: 'Combed cotton yarn 40s',
      spec: '40s Count · Cone Packed',
      supplierId: 'sup-kovai',
      supplierName: 'Kovai Textile Mills',
      regularPricePerKg: 275,
      bulkPricePerKg: 248,
      targetKg: 300,
      joinedKg: 210,
      participants: 6,
      endsIn: '2 days',
      imageUrl: IMG.yarn,
      joinedByMeKg: 0,
    },
  ],
  complaints: [
    {
      id: 'CMP-108',
      orderId: 'B2B-884',
      buyerName: 'Tiruppur Knitwear Exports',
      supplierName: 'Sri Murugan Traders',
      issueType: 'Weave defect',
      description:
        'Minor slub line noticed on 2 meters of the outer roll during incoming inspection.',
      photoUrl: IMG.cottonClose,
      status: 'open',
      createdAt: '2026-12-28',
    },
  ],
  users: [
    {
      id: 'usr-1',
      name: 'Kovai Textile Mills',
      role: 'supplier',
      city: 'Coimbatore',
      category: 'textile',
      phone: '+91 98422 41102',
      suspended: false,
    },
    {
      id: 'usr-2',
      name: 'Tiruppur Knitwear Exports',
      role: 'buyer',
      city: 'Tiruppur',
      category: 'textile',
      phone: '+91 98422 55109',
      suspended: false,
    },
    {
      id: 'usr-3',
      name: 'Sri Murugan Traders',
      role: 'supplier',
      city: 'Tiruppur',
      category: 'textile',
      phone: '+91 98422 65219',
      suspended: false,
    },
    {
      id: 'usr-4',
      name: 'Avinashi Apparel Co.',
      role: 'buyer',
      city: 'Avinashi',
      category: 'textile',
      phone: '+91 94422 88103',
      suspended: false,
    },
  ],
}
