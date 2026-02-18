import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Star, MapPin } from "lucide-react";
import PayPalModal from "../components/PayPalModal";
import { initializeData, getAllHotels, getAllPackages } from "../utils/localStorageUtils";

export default function Home() {
  const [hotels, setHotels] = useState([]);
  const [packages, setPackages] = useState([]);
  const [showPayPal, setShowPayPal] = useState(false);

  useEffect(() => {
    initializeData();
    loadData();
  }, []);

  const loadData = () => {
    const allHotels = getAllHotels();
    const allPackages = getAllPackages();
    setHotels(allHotels.slice(0, 3));
    setPackages(allPackages.slice(0, 2));
  };

  return (
    <div className="min-h-screen">
      <section
        className="relative h-screen flex items-center justify-center"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1758612853656-def5033bccb5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGV4dGVyaW9yJTIwbmlnaHQlMjBwb29sfGVufDB8fHx8MTc3MTAxNDA5N3ww&ixlib=rb-4.1.0&q=85")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-testid="hero-section"
      >
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="relative z-10 text-center text-white px-4 space-y-8 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-serif font-medium tracking-tight leading-tight">
            Luxo Inesquecível
          </h1>
          <p className="text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            Descubra os destinos mais exclusivos do mundo com experiências personalizadas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              to="/hotels"
              data-testid="explore-hotels-button"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              Explorar Hotéis
              <ChevronRight size={18} />
            </Link>
            <Link
              to="/packages"
              data-testid="explore-packages-button"
              className="btn-secondary inline-flex items-center justify-center gap-2"
            >
              Ver Pacotes
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32" data-testid="featured-hotels-section">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Destinos Premium
            </p>
            <h2 className="text-4xl md:text-5xl font-serif font-medium tracking-tight">
              Hotéis em Destaque
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hotels.map((hotel, index) => (
              <Link
                key={hotel.id}
                to={`/hotels/${hotel.id}`}
                data-testid={`hotel-card-${index}`}
                className="group overflow-hidden bg-white border /40 hover:border-accent-gold/50 transition-all duration-500 hover:shadow-lg animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="overflow-hidden h-64">
                  <img
                    src={hotel.image_url}
                    alt={hotel.name}
                    className="w-full h-full object-cover image-hover"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-accent-gold">
                      {hotel.country}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star size={14} className="text-accent-gold fill-accent-gold" />
                      <span className="text-sm font-medium">{hotel.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif font-medium">{hotel.name}</h3>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <MapPin size={16} />
                    <span className="text-sm">{hotel.location}</span>
                  </div>
                  <div className="flex items-end justify-between pt-4 border-t ">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        Por noite
                      </p>
                      <p className="text-2xl font-serif font-medium text-accent-gold">
                        ${hotel.price_per_night}
                      </p>
                    </div>
                    <ChevronRight
                      size={20}
                      className="text-primary-navy group-hover:translate-x-1 transition-transform duration-300"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/hotels"
              data-testid="view-all-hotels-link"
              className="inline-flex items-center gap-2 text-primary-navy hover:text-accent-gold transition-colors duration-300 uppercase tracking-widest text-sm font-medium"
            >
              Ver Todos os Hotéis
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-secondary" data-testid="featured-packages-section">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Jornadas Únicas
            </p>
            <h2 className="text-4xl md:text-5xl font-serif font-medium tracking-tight">
              Pacotes Exclusivos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {packages.map((pkg, index) => (
              <Link
                key={pkg.id}
                to={`/packages/${pkg.id}`}
                data-testid={`package-card-${index}`}
                className="group overflow-hidden bg-white border /40 hover:border-accent-gold/50 transition-all duration-500 hover:shadow-lg animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="overflow-hidden h-80">
                  <img
                    src={pkg.image_url}
                    alt={pkg.name}
                    className="w-full h-full object-cover image-hover"
                  />
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-accent-gold">
                      {pkg.duration_days} Dias
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star size={14} className="text-accent-gold fill-accent-gold" />
                      <span className="text-sm font-medium">{pkg.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-3xl font-serif font-medium">{pkg.name}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    {pkg.description}
                  </p>
                  <div className="flex items-end justify-between pt-4 border-t ">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        A partir de
                      </p>
                      <p className="text-3xl font-serif font-medium text-accent-gold">
                        ${pkg.price}
                      </p>
                    </div>
                    <ChevronRight
                      size={24}
                      className="text-primary-navy group-hover:translate-x-1 transition-transform duration-300"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/packages"
              data-testid="view-all-packages-link"
              className="inline-flex items-center gap-2 text-primary-navy hover:text-accent-gold transition-colors duration-300 uppercase tracking-widest text-sm font-medium"
            >
              Ver Todos os Pacotes
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32" data-testid="support-section">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
          <div className="space-y-6 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-serif font-medium tracking-tight">
              Apoie Nosso Trabalho
            </h2>
            <p className="text-lg font-light leading-relaxed text-muted-foreground max-w-2xl mx-auto">
              Se você aprecia nosso serviço e deseja apoiar financeiramente, sua contribuição é muito bem-vinda.
            </p>
            <button
              onClick={() => setShowPayPal(true)}
              data-testid="support-button"
              className="btn-secondary inline-flex items-center justify-center gap-2 mt-4"
            >
              Apoiar Via PayPal
            </button>
          </div>
        </div>
      </section>

      <PayPalModal isOpen={showPayPal} onClose={() => setShowPayPal(false)} />
    </div>
  );
}