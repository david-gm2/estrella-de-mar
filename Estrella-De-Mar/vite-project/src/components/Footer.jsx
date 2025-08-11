function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-top">
                <div className="footer-column">
                    <h3>Estrella de Mar</h3>
                    <p>Av Rivadavia 7485 “galeria rivadavia center” local 18</p>
                    <p>Horario: Lunes a Viernes de 10 a 19hs</p>
                    <p>Sabados de 9 a 18hs</p>
                    <p>Tel: +54 9 11 2488-7993</p>
                </div>

                <div className="footer-column">
                    <h4>Enlaces</h4>
                    <ul>
                        <li><a href="/about">Sobre nosotros</a></li>
                        <li><a href="/faq">Preguntas frecuentes</a></li>
                        <li><a href="/contact">Contacto</a></li>
                        <li><a href="/policy">Políticas</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4>Seguinos</h4>
                    <div className="social-icons">
                        <a href="https://www.instagram.com/aromamaryestrella/?hl=es" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
                        <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
                        <a href="https://wa.me/549XXXXXXXXXX" target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"></i></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Estrella de Mar. Todos los derechos reservados.</p>
            </div>
        </footer>

    );
}

export default Footer;