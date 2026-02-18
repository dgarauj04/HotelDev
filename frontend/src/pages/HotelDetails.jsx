import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Star, ChevronLeft } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import ReviewSection from "../components/ReviewSection";
import { initializeData, getHotelById } from "../utils/localStorageUtils";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: import("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: import("leaflet/dist/images/marker-icon.png"),
  shadowUrl: import("leaflet/dist/images/marker-shadow.png"),
});

export default function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeData();
    const hotelData = getHotelById(id);
    setHotel(hotelData);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center">
        <p className="text-muted-foreground mb-4">Hotel não encontrado</p>
        <Link to="/hotels" className="text-accent-gold hover:underline">
          Voltar para hotéis
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <Link
          to="/hotels"
          data-testid="back-to-hotels"
          className="inline-flex items-center gap-2 text-primary-navy hover:text-accent-gold transition-colors duration-300 mb-8 uppercase tracking-widest text-xs font-medium"
        >
          <ChevronLeft size={18} />
          Voltar para Hotéis
        </Link>

        <div className="overflow-hidden h-[60vh] mb-12 animate-fade-in-up" data-testid="hotel-hero-image">
          <img
            src={hotel.image_url}
            alt={hotel.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="animate-fade-in-up delay-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-widest text-accent-gold">
                  {hotel.country}
                </span>
                <div className="flex items-center space-x-1">
                  <Star size={18} className="text-accent-gold fill-accent-gold" />
                  <span className="text-lg font-medium">{hotel.rating}</span>
                </div>
              </div>

              <h1 className="text-5xl md:text-6xl font-serif font-medium tracking-tight mb-6">
                {hotel.name}
              </h1>

              <div className="flex items-center space-x-2 text-muted-foreground mb-8">
                <MapPin size={20} />
                <span className="text-lg">{hotel.location}, {hotel.city}</span>
              </div>

              <p className="text-lg font-light leading-relaxed text-muted-foreground">
                {hotel.description}
              </p>
            </div>

            <div className="animate-fade-in-up delay-200">
              <h2 className="text-2xl font-serif font-medium mb-4">Comodidades</h2>
              <div className="grid grid-cols-2 gap-4">
                {hotel.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    data-testid={`amenity-${index}`}
                    className="flex items-center space-x-3 p-4 bg-secondary border "
                  >
                    <div className="w-2 h-2 bg-accent-gold"></div>
                    <span className="font-light">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-in-up delay-300">
              <h2 className="text-2xl font-serif font-medium mb-4">Localização</h2>
              <div className="h-96 border " data-testid="hotel-map">
                <MapContainer
                  center={[hotel.lat, hotel.lng]}
                  zoom={13}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  <Marker position={[hotel.lat, hotel.lng]}>
                    <Popup>{hotel.name}</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>

            <div className="animate-fade-in-up delay-400">
              <ReviewSection itemId={hotel.id} itemType="hotel" />
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white p-8 border  shadow-lg animate-fade-in-up delay-200" data-testid="booking-card">
              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Preço por Noite
                  </p>
                  <p className="text-4xl font-serif font-medium text-accent-gold">
                    ${hotel.price_per_night}
                  </p>
                </div>

                <div className="space-y-3 pt-6 border-t ">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Localização</span>
                    <span className="font-medium">{hotel.city}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Classificação</span>
                    <span className="font-medium flex items-center gap-1">
                      <Star size={14} className="text-accent-gold fill-accent-gold" />
                      {hotel.rating}
                    </span>
                  </div>
                </div>

                <button
                  data-testid="reserve-button"
                  className="w-full btn-primary"
                  onClick={() => alert("Funcionalidade de reserva em desenvolvimento")}
                >
                  Reservar Agora
                </button>

                <p className="text-xs text-center text-muted-foreground">
                  Cancelamento gratuito em até 48h antes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
