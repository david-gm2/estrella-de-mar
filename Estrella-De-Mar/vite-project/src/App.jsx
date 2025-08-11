import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ScrollToTop, Header, Footer } from './components';
import Notification from './components/Notification';
import Home from './pages/Home';
import Products from './pages/Products';
import Login from './pages/Login';
import AdminPanel from './pages/AdminPanel';
import InfoPagos from './pages/InfoPagos';
import InfoLocal from './pages/InfoLocal';
import "./styles/App.css"
import "./styles/Header.css"
import "./styles/Hero.css"
import "./styles/Categorias.css"
import "./styles/FeatureProducts.css"
import "./styles/PromoBanner.css"
import "./styles/Footer.css"
import "./pages/Products.css"

function App() {
  return (
    <AppProvider>
      <ScrollToTop />
      <Routes>
        {/* Rutas de admin sin Header/Footer */}
        <Route path="/admin" element={
          <>
          <Header />
          <AdminPanel />
          <Footer />
          </>
          
          
          } />
          
          
        <Route path="/login" element={<Login />} />
        
        {/* Rutas normales con Header/Footer */}
        <Route path="/" element={
          <>
            <Header />
            <Home />
            <Footer />
          </>
        } />
        <Route path="/productos" element={
          <>
            <Header />
            <Products />
            <Footer />
          </>
        } />
        <Route path="/productos/:category" element={
          <>
            <Header />
            <Products />
            <Footer />
          </>
        } />
        
        <Route path="/info-pagos" element={
          <>
            <Header />
            <InfoPagos />
            <Footer />
          </>
        } />
        
        <Route path="/info-local" element={
          <>
            <Header />
            <InfoLocal />
            <Footer />
          </>
        } />
        
        <Route path="*" element={
          <>
            <Header />
            <h1>404 Not Found</h1>
            <Footer />
          </>
        } />
      </Routes>
      <Notification />
    </AppProvider>
  );
}

export default App;
