import { Cart, Wishlist } from "../assets/Iconos";
import { buildImageUrl } from "../services/api";
import { useApp } from "../context/AppContext";

function ProductCard({ product, className = "" }) {
  const { actions } = useApp();

  if (!product || !product._id) {
    return <div className="product-card error">Producto no válido</div>;
  }

  const handleAddToCart = () => {
    if (product.stock > 0) {
      actions.addToCart(product);
    } else {
      actions.showNotification('Producto sin stock', 'error');
    }
  };

  const handleToggleFavorite = () => {
    actions.toggleFavorite(product);
  };



  return (
    <div className={`product-card ${className}`}>
      <div className="product-buttons-top">
        <button
          className="btn-favorite"
          title="Agregar/quitar de favoritos"
          onClick={handleToggleFavorite}
          data-favorited={actions.isInFavorites(product._id)}
        >
          <Wishlist className="icon" />
        </button>
      </div>

      <img
        src={buildImageUrl(product.images?.[0])}
        alt={product.name}
        loading="lazy"
      />

      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className="product-price">${product.price}</p>

      {product.stock <= 5 && product.stock > 0 && (
        <p className="stock-warning">
          ¡Últimas {product.stock} unidades!
        </p>
      )}

      {product.stock === 0 && (
        <p className="stock-empty">
          Sin stock
        </p>
      )}

      <div className="product-buttons">
        <button
          className="btn-cart"
          title="Agregar al carrito"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          <Cart className="icon" />
          {product.stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard; 