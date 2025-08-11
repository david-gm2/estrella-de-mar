import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { productosAPI, uploadAPI, buildImageUrl } from '../services/api';
import './AdminPanel.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('add');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({});
  
  const { state, actions } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!state.isAuthenticated || state.user?.rol !== 'admin') {
      actions.showNotification('Acceso denegado. Solo administradores.', 'error');
      navigate('/login');
    }
  }, [state.isAuthenticated, state.user, navigate, actions]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productosAPI.getAll();
      setProducts(response.productos || []);
      
      const totalProducts = response.productos?.length || 0;
      const categories = [...new Set(response.productos?.map(p => p.category) || [])];
      const totalStock = response.productos?.reduce((sum, p) => sum + p.stock, 0) || 0;
      const avgPrice = totalProducts > 0 
        ? response.productos.reduce((sum, p) => sum + p.price, 0) / totalProducts 
        : 0;
      
      setStats({
        totalProducts,
        categories: categories.length,
        totalStock,
        avgPrice: Math.round(avgPrice)
      });
    } catch (error) {
      console.error("Error cargando productos:", error);
      actions.showNotification('Error cargando productos', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (!state.isAuthenticated || state.user?.rol !== 'admin') {
    return (
      <div className="admin-loading">
        <div className="loading-spinner">🔄</div>
        <p>Verificando permisos...</p>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <div className="admin-title">
          <h1>Panel de Administración</h1>
          <p>Bienvenido, <strong>{state.user?.email}</strong></p>
        </div>
        <button 
          className="logout-btn"
          onClick={() => {
            actions.logout();
            navigate('/');
          }}
        >
          Cerrar sesión
        </button>
      </header>

      <nav className="admin-nav">
        <button 
          className={activeTab === 'add' ? 'active' : ''}
          onClick={() => setActiveTab('add')}
        >
          ➕ Agregar Producto
        </button>
        <button 
          className={activeTab === 'list' ? 'active' : ''}
          onClick={() => setActiveTab('list')}
        >
          📋 Lista de Productos
        </button>
        <button 
          className={activeTab === 'stats' ? 'active' : ''}
          onClick={() => setActiveTab('stats')}
        >
          📊 Estadísticas
        </button>
      </nav>

      <main className="admin-content">
        {activeTab === 'add' && (
          <AddProductForm onProductAdded={loadProducts} />
        )}
        
        {activeTab === 'list' && (
          <ProductList 
            products={products} 
            onProductUpdated={loadProducts}
            loading={loading}
          />
        )}
        
        {activeTab === 'stats' && (
          <StatsPanel stats={stats} />
        )}
      </main>
    </div>
  );
};

const AddProductForm = ({ onProductAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    brand: 'Estrella de Mar',
    stock: '',
    images: [],
    tags: '',
    isFeatured: false,
    specifications: {
      size: '',
      color: '',
      material: '',
      weight: '',
      dimensions: ''
    }
  });
  
  const [imageFiles, setImageFiles] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  
  const { actions } = useApp();

  const categories = ['velas', 'sahumerios', 'difusores', 'santeria'];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('spec_')) {
      const specName = name.replace('spec_', '');
      setFormData(prev => ({
        ...prev,
        specifications: {
          ...prev.specifications,
          [specName]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles(files);
    
    const previews = files.map(file => URL.createObjectURL(file));
    setPreviewImages(previews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      let imageUrls = ['/img/defaultImg.png'];
      
      if (imageFiles.length > 0) {
        actions.showNotification('Subiendo imágenes...', 'info');
        
        try {
          const uploadResponse = await uploadAPI.uploadImages(imageFiles);
          imageUrls = uploadResponse.images.map(img => img.url);
          
          actions.showNotification('Imágenes subidas exitosamente', 'success');
        } catch (uploadError) {
          actions.showNotification('Error subiendo imágenes, usando imagen por defecto', 'error');
          console.error('Error upload:', uploadError);
        }
      }
      
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        images: imageUrls
      };
      
      const response = await productosAPI.create(productData);
      
      if (response) {
        actions.showNotification('¡Producto creado exitosamente!', 'success');
        
        setFormData({
          name: '',
          description: '',
          price: '',
          category: '',
          brand: 'Estrella de Mar',
          stock: '',
          images: [],
          tags: '',
          isFeatured: false,
          specifications: {
            size: '',
            color: '',
            material: '',
            weight: '',
            dimensions: ''
          }
        });
        setImageFiles([]);
        setPreviewImages([]);
        
        if (onProductAdded) onProductAdded();
      }
    } catch (error) {
      actions.showNotification(error.message || 'Error creando producto', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="add-product-form">
      <h2>Agregar Nuevo Producto</h2>
      
      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-row">
          <div className="form-group">
            <label>Nombre del Producto *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Ej: Vela Aromática de Lavanda"
            />
          </div>
          
          <div className="form-group">
            <label>Categoría *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar categoría</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Descripción *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Describe el producto, sus beneficios y características..."
            rows="4"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Precio *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              placeholder="0.00"
            />
          </div>
          
          <div className="form-group">
            <label>Stock *</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              required
              min="0"
              placeholder="0"
            />
          </div>
          
          <div className="form-group">
            <label>Marca</label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              placeholder="Estrella de Mar"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Tags (separados por comas)</label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="relajación, aromático, natural"
          />
        </div>

        <div className="specs-section">
          <h3>Especificaciones</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Tamaño</label>
              <input
                type="text"
                name="spec_size"
                value={formData.specifications.size}
                onChange={handleChange}
                placeholder="Pequeño/Mediano/Grande"
              />
            </div>
            
            <div className="form-group">
              <label>Color</label>
              <input
                type="text"
                name="spec_color"
                value={formData.specifications.color}
                onChange={handleChange}
                placeholder="Rojo, Azul, etc."
              />
            </div>
            
            <div className="form-group">
              <label>Material</label>
              <input
                type="text"
                name="spec_material"
                value={formData.specifications.material}
                onChange={handleChange}
                placeholder="Cera, Madera, etc."
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Peso</label>
              <input
                type="text"
                name="spec_weight"
                value={formData.specifications.weight}
                onChange={handleChange}
                placeholder="200g, 1kg, etc."
              />
            </div>
            
            <div className="form-group">
              <label>Dimensiones</label>
              <input
                type="text"
                name="spec_dimensions"
                value={formData.specifications.dimensions}
                onChange={handleChange}
                placeholder="10cm x 5cm x 8cm"
              />
            </div>
          </div>
        </div>

        <div className="form-group">
          <label>Imágenes del Producto</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
            className="file-input"
          />
          {previewImages.length > 0 && (
            <div className="image-previews">
              {previewImages.map((preview, index) => (
                <img
                  key={index}
                  src={preview}
                  alt={`Preview ${index + 1}`}
                  className="preview-image"
                />
              ))}
            </div>
          )}
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
            />
            <span>Producto destacado</span>
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={submitting} className="submit-btn">
            {submitting ? '🔄 Creando...' : '✅ Crear Producto'}
          </button>
        </div>
      </form>
    </div>
  );
};

const ProductList = ({ products, onProductUpdated, loading }) => {
  const { actions } = useApp();

  const handleDelete = async (productId, productName) => {
    if (window.confirm(`¿Estás seguro de eliminar "${productName}"?`)) {
      try {
        await productosAPI.delete(productId);
        actions.showNotification('Producto eliminado exitosamente', 'success');
        onProductUpdated();
      } catch (error) {
        console.error('Error eliminando producto:', error);
        actions.showNotification('Error eliminando producto', 'error');
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">🔄</div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <h2>Lista de Productos ({products.length})</h2>
      
      {products.length === 0 ? (
        <div className="empty-state">
          <p>📦 No hay productos creados aún</p>
          <p>¡Crea tu primer producto!</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product._id} className="product-card">
              <div className="product-image">
                <img 
                  src={buildImageUrl(product.images?.[0])} 
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = '/img/defaultImg.png';
                  }}
                />
                {product.isFeatured && <span className="featured-badge">⭐</span>}
              </div>
              
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-category">{product.category}</p>
                <p className="product-price">${product.price}</p>
                <p className="product-stock">Stock: {product.stock}</p>
              </div>
              
              <div className="product-actions">
                <button 
                  className="edit-btn"
                  onClick={() => {
                    actions.showNotification('Función de editar próximamente', 'info');
                  }}
                >
                  Editar
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(product._id, product.name)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const StatsPanel = ({ stats }) => {
  return (
    <div className="stats-panel">
      <h2>Estadísticas</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-info">
            <h3>{stats.totalProducts}</h3>
            <p>Productos Totales</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-info">
            <h3>{stats.categories}</h3>
            <p>Categorías</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-info">
            <h3>{stats.totalStock}</h3>
            <p>Stock Total</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-info">
            <h3>${stats.avgPrice}</h3>
            <p>Precio Promedio</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel; 