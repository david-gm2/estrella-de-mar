import { Link } from "react-router-dom";
import '../styles/PromoBanner.css';

function PromoBanner() {
  return (
    <div className="promo-banner">
      <div className="promo-content">
        <h2 className="promo-title">✨ Oferta especial por tiempo limitado ✨</h2>
        <p className="promo-description">
          Descuento del <strong>25% OFF</strong> en toda la tienda usando el código <strong>ESTRELLA15</strong>
        </p>
        <div className="promo-actions">
          <Link to="/productos" className="promo-btn primary">Comprar ahora</Link>
          <Link to="/catalogo" className="promo-btn secondary">Ver catálogo</Link>
        </div>
      </div>
    </div>
  );
}

export default PromoBanner;
