import { Link, useLocation } from "react-router-dom";
import { heroData } from "../data/heroData";

const Hero = () => {
  const { pathname } = useLocation();

  const { title, subtitle, backgroundImage } = heroData[pathname] || {
    title: "Página no encontrada",
    subtitle: "No se pudo cargar el contenido",
    backgroundImage: "/images/default-bg.jpg",
  };

  const pathSegments = pathname.split("/").filter(Boolean);
  const pathCapitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

{" > "}
{" » "}
{" → "}
  const buildPath = (i) => "/" + pathSegments.slice(0, i + 1).join("/");

  const renderBreadcrumb = () => (
    <nav className="rout-access">
      <Link to="/" className="rout-navigation">Inicio</Link>
      {pathSegments.map((segment, i) => (
        <span key={i}>
          {" / "}
          <Link to={buildPath(i)} className="rout-navigation">
            {pathCapitalize(segment)}
          </Link>
        </span>
      ))}
    </nav>
  );

  return (
    <section className="hero" style={{ backgroundImage: `url(${backgroundImage})` }}>
      {renderBreadcrumb()}

      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>

        {pathname === "/" && (
          <div className="hero-buttons">
            <div className="info-buttons">
              <Link to="/info-pagos" className="btn-secondary">Pagos y Envíos</Link>
              <Link to="/info-local" className="btn-secondary">Nuestro Local</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
