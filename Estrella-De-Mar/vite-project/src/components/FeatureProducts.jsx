import { useState, useRef, useEffect } from "react";
import { productosAPI, apiUtils } from "../services/api";
import ProductCard from "./ProductCard";

function FeatureProducts() {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const trackRef = useRef(null);

  const cardWidth = 260;

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await productosAPI.getFeatured();
        setProducts(data);
        
      } catch (err) {
        console.error('Error cargando productos destacados:', err);
        setError(apiUtils.handleError(err, 'Error cargando productos destacados'));
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const extendedProducts = products.length > 0 ? [
    products[products.length - 1],
    ...products,
    products[0]
  ] : [];

  useEffect(() => {
    if (trackRef.current && products.length > 0) {
      trackRef.current.style.transition = isTransitioning ? "transform 0.5s ease" : "none";
      trackRef.current.style.transform = `translateX(${-currentIndex * cardWidth}px)`;
    }
  }, [currentIndex, isTransitioning, products]);

  const handleTransitionEnd = () => {
    if (currentIndex === 0) {
      setIsTransitioning(false);
      setCurrentIndex(products.length);
    }
    else if (currentIndex === products.length + 1) {
      setIsTransitioning(false);
      setCurrentIndex(1);
    } else {
      setIsTransitioning(false);
    }
  };

  const scrollLeft = () => {
    if (isTransitioning || products.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  };

  const scrollRight = () => {
    if (isTransitioning || products.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  if (loading) {
    return (
      <div className="featured-products-section">
        <h2 className="section-title small">Productos destacados</h2>
        <div className="featured-loading">
          <p>Cargando productos destacados...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="featured-products-section">
        <h2 className="section-title small">Productos destacados</h2>
        <div className="featured-error">
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="retry-btn"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="featured-products-section">
        <h2 className="section-title small">Productos destacados</h2>
        <div className="featured-empty">
          <p>No hay productos destacados disponibles.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="featured-products-section">
      <h2 className="section-title small">Productos destacados</h2>
      <p className="section-subtitle">
        Descubre nuestra selección especial de productos con la mejor calidad y precio
      </p>
      
      <div className="featured-carousel-container">
        <button 
          className="carousel-arrow left" 
          onClick={scrollLeft} 
          disabled={isTransitioning}
        >
          ◀
        </button>
        
        <div className="carousel-window">
          <div
            ref={trackRef}
            className="scrollable-track"
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedProducts.map((product, i) => (
              <ProductCard 
                key={`${product._id || product.id}-${i}`} 
                product={product}
              />
            ))}
          </div>
        </div>
        
        <button 
          className="carousel-arrow right" 
          onClick={scrollRight} 
          disabled={isTransitioning}
        >
          ▶
        </button>
      </div>
    </div>
  );
}

export default FeatureProducts;
