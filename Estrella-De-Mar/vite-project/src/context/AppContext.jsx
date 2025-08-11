import { createContext, useContext, useReducer, useEffect } from 'react';
import { usuariosAPI } from '../services/api';

// Crear el contexto
const AppContext = createContext();

// Estados iniciales
const initialState = {
  // Usuario
  user: null,
  isAuthenticated: false,
  
  // Carrito
  cart: [],
  cartCount: 0,
  cartTotal: 0,
  
  // Favoritos
  favorites: [],
  favoritesCount: 0,
  
  // UI
  loading: false,
  error: null,
  showNotification: false,
  notificationMessage: '',
  notificationType: 'info', // 'info', 'success', 'error'
};

// Tipos de acciones
const ACTION_TYPES = {
  // Usuario
  SET_USER: 'SET_USER',
  LOGOUT_USER: 'LOGOUT_USER',
  
  // Carrito
  ADD_TO_CART: 'ADD_TO_CART',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  UPDATE_CART_QUANTITY: 'UPDATE_CART_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  
  // Favoritos
  ADD_TO_FAVORITES: 'ADD_TO_FAVORITES',
  REMOVE_FROM_FAVORITES: 'REMOVE_FROM_FAVORITES',
  CLEAR_FAVORITES: 'CLEAR_FAVORITES',
  
  // UI
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SHOW_NOTIFICATION: 'SHOW_NOTIFICATION',
  HIDE_NOTIFICATION: 'HIDE_NOTIFICATION',
  
  // Persistencia
  LOAD_PERSISTED_STATE: 'LOAD_PERSISTED_STATE',
};

// Reducer principal
const appReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_USER:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
      };
      
    case ACTION_TYPES.LOGOUT_USER:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        cart: [],
        cartCount: 0,
        cartTotal: 0,
      };
      
    case ACTION_TYPES.ADD_TO_CART: {
      const existingItem = state.cart.find(item => item._id === action.payload._id);
      let newCart;
      
      if (existingItem) {
        // Si ya existe, incrementar cantidad
        newCart = state.cart.map(item =>
          item._id === action.payload._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Si no existe, agregar nuevo item
        newCart = [...state.cart, { ...action.payload, quantity: 1 }];
      }
      
      const newCartTotal = newCart.reduce((total, item) => total + (item.price * item.quantity), 0);
      const newCartCount = newCart.reduce((count, item) => count + item.quantity, 0);
      
      return {
        ...state,
        cart: newCart,
        cartCount: newCartCount,
        cartTotal: newCartTotal,
      };
    }
      
    case ACTION_TYPES.REMOVE_FROM_CART: {
      const filteredCart = state.cart.filter(item => item._id !== action.payload);
      const filteredCartTotal = filteredCart.reduce((total, item) => total + (item.price * item.quantity), 0);
      const filteredCartCount = filteredCart.reduce((count, item) => count + item.quantity, 0);
      
      return {
        ...state,
        cart: filteredCart,
        cartCount: filteredCartCount,
        cartTotal: filteredCartTotal,
      };
    }
      
    case ACTION_TYPES.UPDATE_CART_QUANTITY: {
      const updatedCart = state.cart.map(item =>
        item._id === action.payload.id
          ? { ...item, quantity: Math.max(0, action.payload.quantity) }
          : item
      ).filter(item => item.quantity > 0);
      
      const updatedCartTotal = updatedCart.reduce((total, item) => total + (item.price * item.quantity), 0);
      const updatedCartCount = updatedCart.reduce((count, item) => count + item.quantity, 0);
      
      return {
        ...state,
        cart: updatedCart,
        cartCount: updatedCartCount,
        cartTotal: updatedCartTotal,
      };
    }
      
    case ACTION_TYPES.CLEAR_CART:
      return {
        ...state,
        cart: [],
        cartCount: 0,
        cartTotal: 0,
      };
      
    case ACTION_TYPES.ADD_TO_FAVORITES: {
      const isAlreadyFavorite = state.favorites.find(item => item._id === action.payload._id);
      if (isAlreadyFavorite) return state;
      
      const newFavorites = [...state.favorites, action.payload];
      
      return {
        ...state,
        favorites: newFavorites,
        favoritesCount: newFavorites.length,
      };
    }
      
    case ACTION_TYPES.REMOVE_FROM_FAVORITES: {
      const filteredFavorites = state.favorites.filter(item => item._id !== action.payload);
      
      return {
        ...state,
        favorites: filteredFavorites,
        favoritesCount: filteredFavorites.length,
      };
    }
      
    case ACTION_TYPES.CLEAR_FAVORITES:
      return {
        ...state,
        favorites: [],
        favoritesCount: 0,
      };
      
    case ACTION_TYPES.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
      
    case ACTION_TYPES.SET_ERROR:
      return {
        ...state,
        error: action.payload,
      };
      
    case ACTION_TYPES.SHOW_NOTIFICATION:
      return {
        ...state,
        showNotification: true,
        notificationMessage: action.payload.message,
        notificationType: action.payload.type || 'info',
      };
      
    case ACTION_TYPES.HIDE_NOTIFICATION:
      return {
        ...state,
        showNotification: false,
        notificationMessage: '',
        notificationType: 'info',
      };
      
    case ACTION_TYPES.LOAD_PERSISTED_STATE:
      return {
        ...state,
        ...action.payload,
      };
      
    default:
      return state;
  }
};

// Proveedor del contexto
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Cargar estado persistido al iniciar
  useEffect(() => {
    const loadPersistedState = () => {
      try {
        // Cargar usuario
        const user = usuariosAPI.getCurrentUser();
        if (user) {
          dispatch({ type: ACTION_TYPES.SET_USER, payload: user });
        }
        
        // Cargar carrito
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          const cart = JSON.parse(savedCart);
          const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
          const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
          
          dispatch({
            type: ACTION_TYPES.LOAD_PERSISTED_STATE,
            payload: { cart, cartTotal, cartCount }
          });
        }
        
        // Cargar favoritos
        const savedFavorites = localStorage.getItem('favorites');
        if (savedFavorites) {
          const favorites = JSON.parse(savedFavorites);
          dispatch({
            type: ACTION_TYPES.LOAD_PERSISTED_STATE,
            payload: { favorites, favoritesCount: favorites.length }
          });
        }
      } catch (error) {
        console.error('Error cargando estado persistido:', error);
      }
    };

    loadPersistedState();
  }, []);

  // Persistir carrito cuando cambie
  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(state.cart));
    } catch (error) {
      console.error('Error guardando carrito:', error);
    }
  }, [state.cart]);

  // Persistir favoritos cuando cambien
  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(state.favorites));
    } catch (error) {
      console.error('Error guardando favoritos:', error);
    }
  }, [state.favorites]);

  // Funciones de utilidad
  const actions = {
    // Usuario
    setUser: (user) => dispatch({ type: ACTION_TYPES.SET_USER, payload: user }),
    login: async (credentials) => {
      try {
        dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });
        dispatch({ type: ACTION_TYPES.SET_ERROR, payload: null });
        
        const response = await usuariosAPI.login(credentials);
        
        if (response.success) {
          dispatch({ type: ACTION_TYPES.SET_USER, payload: response.user });
          actions.showNotification(`¡Bienvenido ${response.user.email}!`, 'success');
          return { success: true, user: response.user };
        } else {
          dispatch({ type: ACTION_TYPES.SET_ERROR, payload: response.message });
          actions.showNotification(response.message, 'error');
          return { success: false, message: response.message };
        }
      } catch (error) {
        const errorMessage = error.message || 'Error de conexión';
        dispatch({ type: ACTION_TYPES.SET_ERROR, payload: errorMessage });
        actions.showNotification(errorMessage, 'error');
        return { success: false, message: errorMessage };
      } finally {
        dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
      }
    },
    logout: () => {
      usuariosAPI.logout();
      dispatch({ type: ACTION_TYPES.LOGOUT_USER });
      actions.showNotification('Sesión cerrada', 'info');
    },
    
    // Carrito
    addToCart: (product) => {
      dispatch({ type: ACTION_TYPES.ADD_TO_CART, payload: product });
      actions.showNotification(`${product.name} agregado al carrito`, 'success');
    },
    removeFromCart: (productId) => {
      dispatch({ type: ACTION_TYPES.REMOVE_FROM_CART, payload: productId });
      actions.showNotification('Producto eliminado del carrito', 'info');
    },
    updateCartQuantity: (productId, quantity) => {
      dispatch({ 
        type: ACTION_TYPES.UPDATE_CART_QUANTITY, 
        payload: { id: productId, quantity } 
      });
    },
    clearCart: () => {
      dispatch({ type: ACTION_TYPES.CLEAR_CART });
      actions.showNotification('Carrito vaciado', 'info');
    },
    
    // Favoritos
    addToFavorites: (product) => {
      dispatch({ type: ACTION_TYPES.ADD_TO_FAVORITES, payload: product });
      actions.showNotification(`${product.name} agregado a favoritos`, 'success');
    },
    removeFromFavorites: (productId) => {
      dispatch({ type: ACTION_TYPES.REMOVE_FROM_FAVORITES, payload: productId });
      actions.showNotification('Producto eliminado de favoritos', 'info');
    },
    toggleFavorite: (product) => {
      const isFavorite = state.favorites.find(item => item._id === product._id);
      if (isFavorite) {
        actions.removeFromFavorites(product._id);
      } else {
        actions.addToFavorites(product);
      }
    },
    clearFavorites: () => {
      dispatch({ type: ACTION_TYPES.CLEAR_FAVORITES });
      actions.showNotification('Favoritos eliminados', 'info');
    },
    
    // UI
    setLoading: (loading) => dispatch({ type: ACTION_TYPES.SET_LOADING, payload: loading }),
    setError: (error) => dispatch({ type: ACTION_TYPES.SET_ERROR, payload: error }),
    showNotification: (message, type = 'info') => {
      dispatch({ 
        type: ACTION_TYPES.SHOW_NOTIFICATION, 
        payload: { message, type } 
      });
      
      // Auto-hide después de 3 segundos
      setTimeout(() => {
        dispatch({ type: ACTION_TYPES.HIDE_NOTIFICATION });
      }, 3000);
    },
    hideNotification: () => dispatch({ type: ACTION_TYPES.HIDE_NOTIFICATION }),
    
    // Utilidades
    isInCart: (productId) => state.cart.find(item => item._id === productId),
    isInFavorites: (productId) => state.favorites.find(item => item._id === productId),
    getCartItemQuantity: (productId) => {
      const item = state.cart.find(item => item._id === productId);
      return item ? item.quantity : 0;
    },
  };

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook personalizado para usar el contexto
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp debe ser usado dentro de un AppProvider');
  }
  return context;
};

export default AppContext; 