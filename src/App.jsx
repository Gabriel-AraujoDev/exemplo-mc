import { Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './pages/Home/Home.jsx'
import Store from './pages/Store/Store.jsx'
import ProductDetails from './pages/Store/ProductDetails.jsx'
import Rules from './pages/Rules/Rules.jsx'
import Team from './pages/Team/Team.jsx'
import FAQ from './pages/FAQ/FAQ.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/loja" element={<Store />} />
          <Route path="/loja/:id" element={<ProductDetails />} />
          <Route path="/regras" element={<Rules />} />
          <Route path="/equipe" element={<Team />} />
          <Route path="/faq" element={<FAQ />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
