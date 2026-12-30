import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { AppProvider } from './context'
import { DemoBar, ToastContainer } from './components/UI'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import BuyerHome from './pages/BuyerHome'
import Materials from './pages/Materials'
import Compare from './pages/Compare'
import ProductDetail from './pages/ProductDetail'
import Orders from './pages/Orders'
import GroupPurchase from './pages/GroupPurchase'
import ReportProblem from './pages/ReportProblem'
import SupplierMaterials from './pages/SupplierMaterials'
import SupplierRequests from './pages/SupplierRequests'
import Admin from './pages/Admin'

function AppRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/buyer" element={<BuyerHome />} />
        <Route path="/materials" element={<Materials />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/group-buy" element={<GroupPurchase />} />
        <Route path="/support" element={<ReportProblem />} />
        <Route path="/supplier/materials" element={<SupplierMaterials />} />
        <Route path="/supplier/requests" element={<SupplierRequests />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <AppRoutes />
          <DemoBar />
          <ToastContainer />
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  )
}
