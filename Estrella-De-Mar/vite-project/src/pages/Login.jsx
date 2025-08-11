import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Login.css';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    
    const { state, actions } = useApp();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.email || !formData.password) {
            actions.showNotification('Por favor completa todos los campos', 'error');
            return;
        }
        
        const result = await actions.login(formData);
        
        if (result.success) {
            if (result.user.rol === 'admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        }
    };

    return (
        <div className="login-container">
            <div className="login-form">
                <h2>Iniciar Sesión</h2>
                <p className="login-subtitle">Estrella de Mar - Administración</p>
                
                {state.error && <div className="error-message">{state.error}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="tu@email.com"
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">🔒 Contraseña:</label>
                        <div className="password-input">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                required
                            />
                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? '🙈' : '👁️'}
                            </button>
                        </div>
                    </div>
                    
                    <button type="submit" disabled={state.loading} className="login-button">
                        {state.loading ? ' Iniciando...' : ' Iniciar Sesión'}
                    </button>
                </form>
                
                <div className="login-help">
                </div>
                
                <div className="login-footer">
                    <button 
                        type="button" 
                        onClick={() => navigate('/')}
                        className="back-button"
                    >
                        Volver al inicio
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;