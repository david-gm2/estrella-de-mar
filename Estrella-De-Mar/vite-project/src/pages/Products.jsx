import { useState, useEffect } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { Hero, ScrollToTop, ProductCard } from "../components";
import { productosAPI, apiUtils } from "../services/api";

function Products() {
  const { category: categoryParam } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 
  const [pagination, setPagination] = useState(null);
  
  const [filters, setFilters] = useState({
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    search: '',
    sort: 'createdAt',
    order: 'desc',
    page: 1
  });
  
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const newFilters = {
      category: categoryParam || searchParams.get('category') || '',
      brand: searchParams.get('brand') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      search: searchParams.get('search') || '',
      sort: 'createdAt',
      order: 'desc',
      page: 1
    };
    
    setFilters(newFilters);
  }, [categoryParam, searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const params = Object.entries(filters)
          .filter(([, value]) => value !== '' && value !== null)
          .reduce((acc, [key, value]) => {
            acc[key] = value;
            return acc;
          }, {});
        
        const data = await productosAPI.getAll(params);
        setProducts(data.productos || []);
        setPagination(data.pagination || null);
        
      } catch (err) {
        console.error('Error cargando productos:', err);
        setError(apiUtils.handleError(err, 'Error cargando productos'));
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters]);

  useEffect(() => {
    const fetchCategoriesAndBrands = async () => {
      try {
        const categoriesData = await productosAPI.getCategories();
        setCategories(categoriesData);
        
        const allProductsData = await productosAPI.getAll({ limit: 1000 });
        const uniqueBrands = [...new Set((allProductsData.productos || []).map(p => p.brand))].filter(Boolean);
        setBrands(uniqueBrands);
        
      } catch (err) {
        console.error('Error cargando categorías y marcas:', err);
      }
    };

    fetchCategoriesAndBrands();
  }, []);

  const updateFilter = (key, value) => {
    const newFilters = {
      ...filters,
      [key]: value,
          page: 1
    };
    
    setFilters(newFilters);
    
    const shareableFilters = ['category', 'brand', 'minPrice', 'maxPrice', 'search'];
    
    if (key === 'category') {
      if (value && value !== '') {
        const otherParams = new URLSearchParams();
        Object.entries(newFilters).forEach(([k, v]) => {
          if (shareableFilters.includes(k) && k !== 'category' && v && v !== '') {
            otherParams.set(k, v);
          }
        });
        
        const queryString = otherParams.toString();
        navigate(`/productos/${value}${queryString ? `?${queryString}` : ''}`);
      } else {
        const otherParams = new URLSearchParams();
        Object.entries(newFilters).forEach(([k, v]) => {
          if (shareableFilters.includes(k) && k !== 'category' && v && v !== '') {
            otherParams.set(k, v);
          }
        });
        
        const queryString = otherParams.toString();
        navigate(`/productos${queryString ? `?${queryString}` : ''}`);
      }
    } else if (shareableFilters.includes(key)) {
      const newSearchParams = new URLSearchParams();
      Object.entries(newFilters).forEach(([k, v]) => {
        if (shareableFilters.includes(k) && k !== 'category' && v && v !== '') {
          newSearchParams.set(k, v);
        }
      });
      
      setSearchParams(newSearchParams);
    }
  };

  const changePage = (newPage) => {
    setFilters(prev => ({
      ...prev,
      page: newPage
    }));
  };

  const clearFilters = () => {
    const resetFilters = {
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
      search: '',
      sort: 'createdAt',
      order: 'desc',
      page: 1
    };
    
    setFilters(resetFilters);
    
    navigate('/productos');
  };

  return (
    <>
      <ScrollToTop />
      <Hero />

      <main className='product-container'>
        <aside className='aside-filter'>
          <h3>Filtros</h3>
          
          <div style={{ marginBottom: '20px' }}>
            <input
              type="text"
              placeholder="Buscar productos..."
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: '4px',
                border: '1px solid #ddd'
              }}
            />
          </div>

          <ul>
            <li>
              <select 
                value={filters.category}
                onChange={(e) => updateFilter('category', e.target.value)}
              >
                <option value="">Todas las categorías</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
              <hr />
            </li>

            <li>
              <select 
                value={filters.brand}
                onChange={(e) => updateFilter('brand', e.target.value)}
              >
                <option value="">Todas las marcas</option>
                {brands.map(brand => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
              <hr />
            </li>

            <li>
              <label>Precio mínimo:</label>
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => updateFilter('minPrice', e.target.value)}
                style={{ width: '100%', padding: '5px', margin: '5px 0' }}
              />
              <label>Precio máximo:</label>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => updateFilter('maxPrice', e.target.value)}
                style={{ width: '100%', padding: '5px', margin: '5px 0' }}
              />
              <hr />
            </li>
          </ul>

          <button 
            onClick={clearFilters}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#f5f5f5',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Limpiar filtros
          </button>
        </aside>

        <section className="product-section">
          <div className="product-controls">
            <p>
              {pagination ? 
                `Mostrando ${pagination.totalProducts} productos` : 
                `Mostrando ${products.length} productos`
              }
            </p>
            <select 
              value={`${filters.sort}-${filters.order}`}
              onChange={(e) => {
                const [sort, order] = e.target.value.split('-');
                setFilters(prev => ({
                  ...prev,
                  sort,
                  order,
                  page: 1
                }));
              }}
            >
              <option value="createdAt-desc">Más recientes</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="name-asc">Nombre A-Z</option>
              <option value="name-desc">Nombre Z-A</option>
            </select>
          </div>

          {loading && (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <p>Cargando productos...</p>
            </div>
          )}

          {error && (
            <div style={{ textAlign: 'center', padding: '40px', color: 'red' }}>
              <p>{error}</p>
              <button 
                onClick={() => window.location.reload()}
                style={{ marginTop: '10px', padding: '10px 20px', cursor: 'pointer' }}
              >
                Reintentar
              </button>
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="product-list">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {pagination && pagination.totalPages > 1 && (
                <div className="pagination" style={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: '10px', 
                  marginTop: '30px' 
                }}>
                  <button 
                    onClick={() => changePage(pagination.currentPage - 1)}
                    disabled={!pagination.hasPrevPage}
                    style={{
                      padding: '10px 15px',
                      backgroundColor: pagination.hasPrevPage ? '#2c5530' : '#ccc',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: pagination.hasPrevPage ? 'pointer' : 'not-allowed'
                    }}
                  >
                    Anterior
                  </button>
                  
                  <span style={{ 
                    padding: '10px 15px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '4px'
                  }}>
                    Página {pagination.currentPage} de {pagination.totalPages}
                  </span>
                  
                  <button 
                    onClick={() => changePage(pagination.currentPage + 1)}
                    disabled={!pagination.hasNextPage}
                    style={{
                      padding: '10px 15px',
                      backgroundColor: pagination.hasNextPage ? '#2c5530' : '#ccc',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: pagination.hasNextPage ? 'pointer' : 'not-allowed'
                    }}
                  >
                    Siguiente
                  </button>
                </div>
              )}
    
              {products.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <p>No se encontraron productos con los filtros seleccionados.</p>
                  <button 
                    onClick={clearFilters}
                    style={{ marginTop: '10px', padding: '10px 20px', cursor: 'pointer' }}
                  >
                    Limpiar filtros
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </>
  );
}

export default Products;

