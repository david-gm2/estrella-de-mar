import { useState } from 'react';
import './InfoPagos.css';

const InfoPagos = () => {
  const [activeSection, setActiveSection] = useState('envios');

  const sections = {
    envios: {
      title: 'Envíos y Entregas',
      content: (
        <div className="info-content">
          <h3>🚚 Modalidades de Entrega</h3>
          <div className="delivery-options">
            <div className="delivery-card">
              <h4>Retiro en Local</h4>
              <p>Retirá tu pedido en nuestro local sin costo adicional</p>
              <ul>
                <li>Horarios: Lunes a Viernes 9:00 - 18:00</li>
                <li>Sábados: 9:00 - 13:00</li>
                <li>Te avisamos cuando esté listo</li>
              </ul>
            </div>
            <div className="delivery-card">
              <h4>Envío a Domicilio</h4>
              <p>Recibí tu pedido en la comodidad de tu hogar</p>
              <ul>
                <li>CABA: $2.500 - Entrega en 24/48hs</li>
                <li>GBA: $3.500 - Entrega en 2/3 días</li>
                <li>Interior: $4.500 - Entrega en 3/5 días</li>
              </ul>
            </div>
          </div>
          <div className="shipping-info">
            <p><strong>Envío gratuito</strong> en compras superiores a $15.000</p>
            <p><strong>Horario de entrega:</strong> Lunes a Viernes de 9:00 a 18:00hs</p>
          </div>
        </div>
      )
    },
    pagos: {
      title: 'Métodos de Pago',
      content: (
        <div className="info-content">
          <h3>💳 Formas de Pago Disponibles</h3>
          <div className="payment-methods">
            <div className="payment-card">
              <h4>Tarjetas de Crédito/Débito</h4>
              <ul>
                <li>Visa, Mastercard, American Express</li>
                <li>Hasta 12 cuotas sin interés</li>
                <li>Proceso seguro con encriptación SSL</li>
              </ul>
            </div>
            <div className="payment-card">
              <h4>Transferencia Bancaria</h4>
              <ul>
                <li>10% de descuento en transferencias</li>
                <li>Acreditación inmediata</li>
                <li>CBU disponible al finalizar compra</li>
              </ul>
            </div>
            <div className="payment-card">
              <h4>Mercado Pago</h4>
              <ul>
                <li>Pago con QR en el local</li>
                <li>Cuotas disponibles</li>
                <li>Seguridad garantizada</li>
              </ul>
            </div>
            <div className="payment-card">
              <h4>Efectivo</h4>
              <ul>
                <li>Solo para retiro en local</li>
                <li>5% de descuento adicional</li>
                <li>Sin gastos de procesamiento</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    cambios: {
      title: 'Cambios y Devoluciones',
      content: (
        <div className="info-content">
          <h3>🔄 Política de Cambios</h3>
          <div className="policy-section">
            <h4>Condiciones para Cambios</h4>
            <ul>
              <li>Hasta 30 días desde la compra</li>
              <li>Productos sin usar y en su empaque original</li>
              <li>Presentar ticket o comprobante de compra</li>
              <li>No se aceptan cambios en productos personalizados</li>
            </ul>
            
            <h4>Proceso de Cambio</h4>
            <ol>
              <li>Contactános por WhatsApp o email</li>
              <li>Enviá fotos del producto</li>
              <li>Te indicamos el procedimiento</li>
              <li>Cambio efectivo en 24-48hs</li>
            </ol>
            
            <h4>Devoluciones</h4>
            <p>Solo por productos defectuosos o error en el envío. El reembolso se realiza por el mismo medio de pago en 5-10 días hábiles.</p>
          </div>
        </div>
      )
    },
    garantia: {
      title: 'Garantía y Calidad',
      content: (
        <div className="info-content">
          <h3>✨ Nuestra Garantía de Calidad</h3>
          <div className="guarantee-section">
            <div className="guarantee-card">
              <h4>Productos Artesanales</h4>
              <p>Todos nuestros productos son elaborados de forma artesanal con ingredientes naturales de la más alta calidad.</p>
            </div>
            <div className="guarantee-card">
              <h4>Garantía de Satisfacción</h4>
              <p>Si no estás completamente satisfecho con tu compra, te devolvemos el dinero sin preguntas.</p>
            </div>
            <div className="guarantee-card">
              <h4>Frescura Garantizada</h4>
              <p>Todos nuestros productos aromáticos mantienen su frescura por mínimo 12 meses desde la fecha de elaboración.</p>
            </div>
          </div>
        </div>
      )
    }
  };

  return (
    <div className="info-pagos-container">
      <div className="info-header">
        <h1>Información de Compra</h1>
        <p>Todo lo que necesitás saber sobre pagos, envíos y políticas</p>
      </div>
      
      <div className="info-navigation">
        {Object.entries(sections).map(([key, section]) => (
          <button
            key={key}
            className={`nav-button ${activeSection === key ? 'active' : ''}`}
            onClick={() => setActiveSection(key)}
          >
            {section.title}
          </button>
        ))}
      </div>
      
      <div className="info-section">
        <h2>{sections[activeSection].title}</h2>
        {sections[activeSection].content}
      </div>
      
      <div className="contact-support">
        <h3>¿Tenés alguna duda?</h3>
        <p>Contactanos y te ayudamos con tu compra</p>
        <div className="contact-buttons">
          <button className="whatsapp-btn">
            WhatsApp: +54 9 11 1234-5678
          </button>
          <button className="email-btn">
            Email: info@estrellademar.com
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoPagos; 