const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
const SERVER_BASE_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';

// Configuración base para fetch
const apiConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
};

// Función para manejar respuestas (compatible con formatos antiguos y nuevos)
const handleResponse = async (response) => {
  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = isJson ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    const message = (data && (
      data.mensaje ||
      data.error?.message ||
      data.message ||
      (typeof data === 'string' ? data : null)
    )) || `Error ${response.status}`;

    const error = new Error(message);
    error.status = response.status;
    error.code = data?.error?.code || data?.code;
    error.details = data?.error?.details || data?.errores;
    throw error;
  }

  return data ?? (await response.text());
};

// Función para agregar token a las peticiones
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// PRODUCTOS
export const productosAPI = {
  // Obtener todos los productos con filtros
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const url = `${API_BASE_URL}/productos${queryString ? `?${queryString}` : ''}`;
    
    const response = await fetch(url, {
      ...apiConfig,
      method: 'GET',
    });
    
    return handleResponse(response);
  },

  // Obtener producto por ID
  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/productos/${id}`, {
      ...apiConfig,
      method: 'GET',
    });
    
    return handleResponse(response);
  },

  // Obtener productos destacados
  getFeatured: async () => {
    const response = await fetch(`${API_BASE_URL}/productos/destacados`, {
      ...apiConfig,
      method: 'GET',
    });
    
    return handleResponse(response);
  },

  // Obtener categorías
  getCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/productos/categorias`, {
      ...apiConfig,
      method: 'GET',
    });
    
    return handleResponse(response);
  },

  // Crear producto (solo admin)
  create: async (productData) => {
    const response = await fetch(`${API_BASE_URL}/productos`, {
      ...apiConfig,
      headers: {
        ...apiConfig.headers,
        ...getAuthHeaders(),
      },
      method: 'POST',
      body: JSON.stringify(productData),
    });
    
    return handleResponse(response);
  },

  // Actualizar producto (solo admin)
  update: async (id, productData) => {
    const response = await fetch(`${API_BASE_URL}/productos/${id}`, {
      ...apiConfig,
      headers: {
        ...apiConfig.headers,
        ...getAuthHeaders(),
      },
      method: 'PUT',
      body: JSON.stringify(productData),
    });
    
    return handleResponse(response);
  },

  // Eliminar producto (solo admin)
  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/productos/${id}`, {
      ...apiConfig,
      headers: {
        ...apiConfig.headers,
        ...getAuthHeaders(),
      },
      method: 'DELETE',
    });
    
    return handleResponse(response);
  },
};

// USUARIOS
export const usuariosAPI = {
  // Registro
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/usuarios/register`, {
      ...apiConfig,
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    return handleResponse(response);
  },

  // Login
  login: async (credentials) => {
    try {
      const response = await fetch(`${API_BASE_URL}/usuarios/login`, {
        ...apiConfig,
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      
      const data = await handleResponse(response);
      
      // Guardar token en localStorage
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.usuario));
      }
      
      return {
        success: true,
        user: data.usuario,
        token: data.token,
        message: data.mensaje
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Error de conexión'
      };
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Obtener usuario actual
  getCurrentUser: () => {
    const userString = localStorage.getItem('user');
    return userString ? JSON.parse(userString) : null;
  },

  // Verificar si está autenticado
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  // Verificar si es admin
  isAdmin: () => {
    const user = usuariosAPI.getCurrentUser();
    return user?.rol === 'admin';
  },
};

// UTILIDADES
// UPLOAD DE ARCHIVOS
export const uploadAPI = {
  // Subir múltiples imágenes
  uploadImages: async (files) => {
    try {
      const formData = new FormData();
      
      // Agregar archivos al FormData
      for (let i = 0; i < files.length; i++) {
        formData.append('images', files[i]);
      }
      
      const response = await fetch(`${API_BASE_URL}/upload/images`, {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
        },
        body: formData,
      });
      
      return handleResponse(response);
    } catch (error) {
      throw new Error(error.message || 'Error subiendo imágenes');
    }
  },

  // Eliminar imagen de Cloudinary
  deleteImage: async (publicId) => {
    try {
      const encodedPublicId = encodeURIComponent(publicId);
      const response = await fetch(`${API_BASE_URL}/upload/images/${encodedPublicId}`, {
        method: 'DELETE',
        headers: {
          ...apiConfig.headers,
          ...getAuthHeaders(),
        },
      });
      
      return handleResponse(response);
    } catch (error) {
      throw new Error(error.message || 'Error eliminando imagen');
    }
  },
};

export const apiUtils = {
  // Interceptor para manejar errores 401 (token expirado)
  setupInterceptors: () => {
    const originalFetch = window.fetch;
    
    window.fetch = async (...args) => {
      try {
        const response = await originalFetch(...args);
        
        if (response.status === 401) {
          // Token expirado, limpiar localStorage y redirigir
          usuariosAPI.logout();
          window.location.href = '/login';
        }
        
        return response;
      } catch (error) {
        console.error('Error en la petición:', error);
        throw error;
      }
    };
  },

  // Función para mostrar errores
  handleError: (error, defaultMessage = 'Ha ocurrido un error') => {
    console.error('API Error:', error);
    return error.message || defaultMessage;
  },
};

// Configurar interceptors al cargar el módulo
if (typeof window !== 'undefined') {
  apiUtils.setupInterceptors();
}

// Función para construir URLs de imágenes correctamente
export const buildImageUrl = (imagePath) => {
  if (!imagePath) return 'https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/defaultImg.png';
  
  // Si ya es una URL completa (Cloudinary o cualquier URL externa)
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  // Si es una imagen local del proyecto (como /img/defaultImg.png)
  if (imagePath.startsWith('/img/')) {
    return imagePath;
  }
  
  // Si es una imagen subida localmente (para compatibilidad hacia atrás)
  if (imagePath.startsWith('/uploads/')) {
    return `${SERVER_BASE_URL}${imagePath}`;
  }
  
  // Si es un public_id de Cloudinary sin protocolo
  if (imagePath.includes('estrella-de-mar/products/')) {
    return `https://res.cloudinary.com/digete28l/image/upload/${imagePath}`;
  }
  
  // Por defecto, devolver imagen por defecto de Cloudinary
  return 'https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/defaultImg.png';
};

// Función para obtener múltiples URLs de imágenes
export const buildImageUrls = (images) => {
  if (!images || !Array.isArray(images)) return ['https://res.cloudinary.com/digete28l/image/upload/v1/estrella-de-mar/products/defaultImg.png'];
  
  return images.map(img => buildImageUrl(img));
};

export default {
  productos: productosAPI,
  usuarios: usuariosAPI,
  utils: apiUtils,
}; 