import categories from "../assets/datos.json"
import { Link } from "react-router-dom"

const Categories = () => {
  return (
    <div className="categories">
      <div className="category-header">
        <h2 className="section-title">
          Nuestra Selección
        </h2>
        <p className="category-subtitle">
          Cada elemento elegido para acompañar tu camino personal
        </p>
        <div className="energy-line"></div>
      </div>
      
      <div className="category-grid">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/productos/${category.value}`}
            className="category-card"
            style={{ backgroundImage: `url('/img/${category.img}')` }}
          >
            <div className="category-overlay"></div>
            <div className="category-glow"></div>
            <div className="category-content">
              <div className="category-info">
                <h3 className="category-title">{category.name}</h3>
                <p className="category-description">{category.description}</p>
                <div className="category-action">
                  <span>Explorar</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      <div className="category-footer">
        <Link to="/productos" className="btn-view-all">
          Ver colección completa
        </Link>
      </div>
    </div>
  )
};

export default Categories;
