import './InfoLocal.css';

const InfoLocal = () => {
  return (
    <div className="info-local-container">
      <div className="local-header">
        <h1>Nuestro Local</h1>
        <p>Conocé más sobre Estrella de Mar y nuestro espacio de bienestar</p>
      </div>

      <div className="local-sections">
        <section className="about-section">
          <div className="about-content">
            <div className="about-text">
              <h2>Nuestra Historia</h2>
              <p>
                Estrella de Mar nació del amor por los aromas ancestrales y la búsqueda del bienestar espiritual. 
                Desde hace más de 5 años, nos dedicamos a crear productos artesanales que conectan con la 
                esencia de cada persona.
              </p>
              <p>
                Nuestro local es más que una tienda: es un espacio de encuentro donde la tradición se 
                combina con la calidad moderna. Cada producto es seleccionado y elaborado con cuidado, 
                pensando en brindar momentos únicos de relajación y conexión espiritual.
              </p>
            </div>
            <div className="about-image">
              <img src="/img/main-logo.png" alt="Estrella de Mar" className="logo-image" />
            </div>
          </div>
        </section>

        <section className="location-section">
          <h2>📍 Ubicación y Horarios</h2>
          <div className="location-grid">
            <div className="location-card">
              <h3>Dirección</h3>
              <p>
                <strong>Av. Corrientes 1234</strong><br />
                Barrio Balvanera<br />
                Ciudad Autónoma de Buenos Aires<br />
                C1043AAZ
              </p>
              <div className="transport-info">
                <h4>🚇 Cómo llegar</h4>
                <ul>
                  <li><strong>Subte:</strong> Línea B (Estación Carlos Gardel)</li>
                  <li><strong>Colectivos:</strong> 24, 26, 99, 124, 168</li>
                  <li><strong>Auto:</strong> Estacionamiento disponible en la zona</li>
                </ul>
              </div>
            </div>
            
            <div className="schedule-card">
              <h3>Horarios de Atención</h3>
              <div className="schedule-list">
                <div className="schedule-item">
                  <span className="day">Lunes a Viernes</span>
                  <span className="time">9:00 - 18:00</span>
                </div>
                <div className="schedule-item">
                  <span className="day">Sábados</span>
                  <span className="time">9:00 - 13:00</span>
                </div>
                <div className="schedule-item">
                  <span className="day">Domingos</span>
                  <span className="time">Cerrado</span>
                </div>
              </div>
              <p className="schedule-note">
                <strong>Nota:</strong> Durante diciembre extendemos horarios. 
                Consultá nuestras redes para horarios especiales.
              </p>
            </div>
          </div>
        </section>

        <section className="services-section">
          <h2>Servicios en el Local</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🛒</div>
              <h3>Venta Presencial</h3>
              <p>Visitá nuestro local y descubrí todos nuestros productos. Podés tocar, oler y conocer cada artículo antes de comprarlo.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">🎯</div>
              <h3>Asesoramiento Personalizado</h3>
              <p>Nuestro equipo te ayuda a elegir los productos perfectos según tus necesidades y preferencias aromáticas.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">🎁</div>
              <h3>Armado de Kits</h3>
              <p>Creamos combinaciones especiales y kits personalizados para regalos o uso personal.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">📦</div>
              <h3>Retiro de Pedidos Online</h3>
              <p>Comprá online y retirá en el local sin costo adicional. Te avisamos cuando esté listo.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">🔄</div>
              <h3>Cambios y Consultas</h3>
              <p>Realizá cambios, consultás dudas o resolvé cualquier inconveniente directamente en el local.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">💡</div>
              <h3>Talleres y Eventos</h3>
              <p>Participá de nuestros talleres de aromaterapia y eventos especiales. Seguinos en redes para enterarte.</p>
            </div>
          </div>
        </section>

        <section className="contact-section">
          <h2>Contacto Directo</h2>
          <div className="contact-grid">
            <div className="contact-method">
              <h3>📞 Teléfono</h3>
              <p>+54 11 4372-8901</p>
              <span>Lun a Vie: 9:00 - 18:00</span>
            </div>
            
            <div className="contact-method">
              <h3>📱 WhatsApp</h3>
              <p>+54 9 11 1234-5678</p>
              <span>Respuesta inmediata</span>
            </div>
            
            <div className="contact-method">
              <h3>📧 Email</h3>
              <p>info@estrellademar.com</p>
              <span>Respuesta en 24hs</span>
            </div>
            
            <div className="contact-method">
              <h3>📱 Redes Sociales</h3>
              <p>@estrellademar_oficial</p>
              <span>Instagram y Facebook</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default InfoLocal; 