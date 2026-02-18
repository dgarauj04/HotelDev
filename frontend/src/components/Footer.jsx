import { MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-primary-navy text-white py-20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="text-3xl font-serif font-medium text-accent-gold">
              HotelDev
            </h3>
            <p className="text-sm font-light leading-relaxed opacity-80">
              Experiências de viagem exclusivas para os mais exigentes viajantes.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest mb-4 text-accent-gold">
              Navegação
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm font-light hover:text-accent-gold transition-colors duration-300">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/hotels" className="text-sm font-light hover:text-accent-gold transition-colors duration-300">
                  Hotéis
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-sm font-light hover:text-accent-gold transition-colors duration-300">
                  Pacotes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest mb-4 text-accent-gold">
              Contato
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-sm font-light">
                <Mail size={16} className="text-accent-gold" />
                <span>contact@hoteldev.com</span>
              </li>
              <li className="flex items-center space-x-2 text-sm font-light">
                <Phone size={16} className="text-accent-gold" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-2 text-sm font-light">
                <MapPin size={16} className="text-accent-gold mt-1" />
                <span>Monaco, Monte Carlo</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest mb-4 text-accent-gold">
              Siga-nos
            </h4>
            <div className="flex space-x-4">
              <a href="https://instagram.com/dgaraujoo_" target="_blank" className="text-sm font-light hover:text-accent-gold transition-colors duration-300">
                Instagram
              </a>
              <a href="https://linkedin.com/in/douglas-araujo-dgprogdev" target="_blank" className="text-sm font-light hover:text-accent-gold transition-colors duration-300">
                Linkedin
              </a>
              <a href="https://github.com/dgarauj04" target="_blank" className="text-sm font-light hover:text-accent-gold transition-colors duration-300">
                Github
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-xs uppercase tracking-widest opacity-60">
            © 2026 HotelDev. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}