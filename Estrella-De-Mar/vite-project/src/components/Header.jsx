import { Link } from "react-router-dom";
import { List, Loupe, Profile, Cart, Wishlist } from "../assets/Iconos";
import { useApp } from "../context/AppContext";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const Header = () => {
    const { state } = useApp();
    const { cartCount, favoritesCount, user, isAuthenticated } = state;
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const isHomePage = location.pathname === "/";
    
    const pagesWithHero = ["/", "/productos"];
    const hasHero = pagesWithHero.includes(location.pathname) || location.pathname.startsWith("/productos/");
    
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        if (hasHero) {
            window.addEventListener('scroll', handleScroll, { passive: true });
            
            return () => {
                window.removeEventListener('scroll', handleScroll);
            };
        }
    }, [hasHero]);

    return (
        <>
            
            <header className={`header ${hasHero ? 'header-with-hero' : 'header-without-hero'} ${(isScrolled && hasHero) || !hasHero ? "solid" : ""}`}>
                
                <div className="left-section">
                    <List className="icon" />
                </div>

                <div className="center-section">
                    <Link to="/" className={`header-logo-link ${(isScrolled && hasHero) || !hasHero || !isHomePage ? "visible" : "hidden"}`}>
                        <img src="/main-logo.png" alt="Estrella de Mar" className="header-logo" />
                        <div className="header-text">
                            <span className="header-title">Estrella de Mar</span>
                            <span className="header-subtitle">Santería y aromaterapia</span>
                        </div>
                    </Link>
                </div>

                
                <div className="right-section">
                    <div className="icon-wrapper">
                        <Loupe className="icon" />
                    </div>
                    
                    <div className="icon-wrapper">
                        {isAuthenticated ? (
                            <div className="user-profile" title={`Bienvenido, ${user?.email} (${user?.rol})`}>
                                <Profile className="icon" />
                                <span className="user-indicator">
                                    {user?.email?.charAt(0).toUpperCase()}
                                </span>
                                {user?.rol === 'admin' && (
                                    <span className="admin-badge">👑</span>
                                )}
                            </div>
                        ) : (
                            <Link to="/login" className="login-link" title="Iniciar sesión">
                                <Profile className="icon" />
                            </Link>
                        )}
                    </div>
                    
                    <div className="icon-wrapper">
                        <Wishlist className="icon" />
                        {favoritesCount > 0 && (
                            <span className="counter-badge">{favoritesCount}</span>
                        )}
                    </div>
                    
                    <div className="icon-wrapper">
                        <Cart className="icon" />
                        {cartCount > 0 && (
                            <span className="counter-badge">{cartCount}</span>
                        )}
                    </div>
                </div>
            </header>

            {isHomePage && (
                <div className="hero-title-wrapper">
                    <Link to="/" className={`hero-title-link ${isScrolled ? "scrolled" : "initial"}`}>
                        <div className="hero-text">
                            <h1 className="hero-title">Estrella de Mar</h1>
                            <h3 className="hero-subtitle">Santería y aromaterapia</h3>
                        </div>
                    </Link>
                </div>
            )}
        </>
    );
};

export default Header;
