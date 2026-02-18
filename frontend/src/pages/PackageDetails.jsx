import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Star, ChevronLeft, Clock, Check } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import ReviewSection from "../components/ReviewSection";
import { initializeData, getPackageById } from "../utils/localStorageUtils";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: import("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: import("leaflet/dist/images/marker-icon.png"),
  shadowUrl: import("leaflet/dist/images/marker-shadow.png"),
});

export default function PackageDetails() {
  const { id } = useParams();
  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeData();
    const pkgData = getPackageById(id);
    setPackageData(pkgData);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  if (!packageData) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center">
        <p className="text-muted-foreground mb-4">Pacote não encontrado</p>
        <Link to="/packages" className="text-accent-gold hover:underline">
          Voltar para pacotes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <Link
          to="/packages"
          data-testid="back-to-packages"
          className="inline-flex items-center gap-2 text-primary-navy hover:text-accent-gold transition-colors duration-300 mb-8 uppercase tracking-widest text-xs font-medium"
        >
          <ChevronLeft size={18} />
          Voltar para Pacotes
        </Link>

        <div className="overflow-hidden h-[60vh] mb-12 animate-fade-in-up" data-testid="package-hero-image">
          <img
            src={packageData.image_url}
            alt={packageData.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="animate-fade-in-up delay-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-widest text-accent-gold flex items-center gap-2">
                  <Clock size={16} />
                  {packageData.duration_days} Dias
                </span>
                <div className="flex items-center space-x-1">
                  <Star size={18} className="text-accent-gold fill-accent-gold" />
                  <span className="text-lg font-medium">{packageData.rating}</span>
                </div>
              </div>

              <h1 className="text-5xl md:text-6xl font-serif font-medium tracking-tight mb-6">
                {packageData.name}
              </h1>

              <div className="flex items-center space-x-2 text-muted-foreground mb-8">
                <MapPin size={20} />
                <span className="text-lg">{packageData.destination}</span>
              </div>

              <p className="text-lg font-light leading-relaxed text-muted-foreground">
                {packageData.description}
              </p>
            </div>

            <div className="animate-fade-in-up delay-200">
              <h2 className="text-2xl font-serif font-medium mb-6">O que está incluído</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {packageData.inclusions.map((inclusion, index) => (
                  <div
                    key={index}
                    data-testid={`inclusion-${index}`}
                    className="flex items-start space-x-3 p-4 bg-secondary border "
                  >
                    <Check size={20} className="text-accent-gold flex-shrink-0 mt-0.5" />
                    <span className="font-light">{inclusion}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-in-up delay-300">
              <h2 className="text-2xl font-serif font-medium mb-4">Itinerário</h2>
              <div className="p-6 bg-white border " data-testid="itinerary-section">
                <p className="text-base font-light leading-relaxed whitespace-pre-line">
                  {packageData.itinerary}
                </p>
              </div>
            </div>

            <div className="animate-fade-in-up delay-400">
              <h2 className="text-2xl font-serif font-medium mb-4">Localização</h2>
              <div className="h-96 border " data-testid="package-map">
                <MapContainer
                  center={[packageData.lat, packageData.lng]}
                  zoom={6}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  <Marker position={[packageData.lat, packageData.lng]}>
                    <Popup>{packageData.name}</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>

            <div className="animate-fade-in-up delay-500">
              <ReviewSection itemId={packageData.id} itemType="package" />
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white p-8 border  shadow-lg animate-fade-in-up delay-200" data-testid="booking-card">
              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Preço Total
                  </p>
                  <p className="text-4xl font-serif font-medium text-accent-gold">
                    ${packageData.price}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Para {packageData.duration_days} dias
                  </p>
                </div>

                <div className="space-y-3 pt-6 border-t ">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Destino</span>
                    <span className="font-medium">{packageData.destination}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Duração</span>
                    <span className="font-medium">{packageData.duration_days} dias</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Classificação</span>
                    <span className="font-medium flex items-center gap-1">
                      <Star size={14} className="text-accent-gold fill-accent-gold" />
                      {packageData.rating}
                    </span>
                  </div>
                </div>

                <button
                  data-testid="book-button"
                  className="w-full btn-primary"
                  onClick={() => alert("Funcionalidade de reserva em desenvolvimento")}
                >
                  Reservar Pacote
                </button>

                <p className="text-xs text-center text-muted-foreground">
                  Parcelamento em até 12x sem juros
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
