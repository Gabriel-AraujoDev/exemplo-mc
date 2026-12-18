import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './pages/Home/Home.jsx'
import Store from './pages/Store/Store.jsx'
import ProductDetails from './pages/Store/ProductDetails.jsx'
import Rules from './pages/Rules/Rules.jsx'
import Team from './pages/Team/Team.jsx'
import FAQ from './pages/FAQ/FAQ.jsx'
import { AdminAuthProvider } from './admin/context/AdminAuthContext.jsx'
import AdminGuard from './admin/components/AdminGuard.jsx'
import AdminLayout from './admin/components/AdminLayout.jsx'
import AdminLogin from './admin/pages/AdminLogin.jsx'
import AdminDashboard from './admin/pages/AdminDashboard.jsx'
import AdminProducts from './admin/pages/AdminProducts.jsx'
import AdminProductForm from './admin/pages/AdminProductForm.jsx'
import { AdminToastProvider } from './admin/components/AdminToastProvider.jsx'

function App() {
  const location = useLocation()
  const isAdminPath = location.pathname.startsWith('/admin')
  return (
    <AdminAuthProvider>
      <AdminToastProvider>
      {!isAdminPath && <Header />}
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/loja" element={<Store />} />
          <Route path="/loja/:id" element={<ProductDetails />} />
          <Route path="/regras" element={<Rules />} />
          <Route path="/equipe" element={<Team />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<AdminGuard />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="products/new" element={<AdminProductForm />} />
              <Route path="products/edit/:id" element={<AdminProductForm />} />
            </Route>
          </Route>
        </Routes>
      </div>
      {!isAdminPath && <Footer />}
      </AdminToastProvider>
    </AdminAuthProvider>
  )
}
export default App
