import { useState, useEffect } from "react";
import { Search, SlidersHorizontal, Star, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Input } from "../components/ui/input";
import { Slider } from "../components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { initializeData, getAllHotels, searchHotels } from "../utils/localStorageUtils";

export default function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [minRating, setMinRating] = useState(0);
  const [selectedCity, setSelectedCity] = useState("all");

  useEffect(() => {
    initializeData();
    const allHotels = getAllHotels();
    setHotels(allHotels);
    setFilteredHotels(allHotels);
  }, []);

  useEffect(() => {
    applyFilters();
  }, [hotels, searchTerm, priceRange, minRating, selectedCity]);

  const applyFilters = () => {
    let filtered = searchTerm ? searchHotels(searchTerm) : [...hotels];

    filtered = filtered.filter(
      (hotel) =>
        hotel.price_per_night >= priceRange[0] &&
        hotel.price_per_night <= priceRange[1]
    );

    if (minRating > 0) {
      filtered = filtered.filter((hotel) => hotel.rating >= minRating);
    }

    if (selectedCity !== "all") {
      filtered = filtered.filter((hotel) => hotel.city === selectedCity);
    }

    setFilteredHotels(filtered);
  };

  const cities = ["all", ...new Set(hotels.map((h) => h.city))];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-serif font-medium tracking-tight mb-4">
            Hotéis de Luxo
          </h1>
          <p className="text-lg font-light text-muted-foreground max-w-2xl mx-auto">
            Explore nossa coleção exclusiva de hotéis premium ao redor do mundo
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-6" data-testid="filters-sidebar">
            <div className="bg-white p-6 border ">
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal size={20} className="text-accent-gold" />
                <h3 className="text-lg font-serif font-medium">Filtros</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                    Buscar
                  </label>
                  <div className="relative">
                    <Search
                      size={18}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      type="text"
                      placeholder="Nome ou localização"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      data-testid="search-input"
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                    Cidade
                  </label>
                  <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger data-testid="city-filter">
                      <SelectValue placeholder="Todas as cidades" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city === "all" ? "Todas as cidades" : city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                    Preço por Noite: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <Slider
                    min={0}
                    max={2000}
                    step={50}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    data-testid="price-slider"
                    className="mt-4"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                    Classificação Mínima
                  </label>
                  <Select value={minRating.toString()} onValueChange={(val) => setMinRating(parseFloat(val))}>
                    <SelectTrigger data-testid="rating-filter">
                      <SelectValue placeholder="Todas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Todas</SelectItem>
                      <SelectItem value="4">4+ Estrelas</SelectItem>
                      <SelectItem value="4.5">4.5+ Estrelas</SelectItem>
                      <SelectItem value="4.8">4.8+ Estrelas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-sm text-muted-foreground" data-testid="results-count">
                {filteredHotels.length} {filteredHotels.length === 1 ? "hotel encontrado" : "hotéis encontrados"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredHotels.map((hotel, index) => (
                <Link
                  key={hotel.id}
                  to={`/hotels/${hotel.id}`}
                  data-testid={`hotel-item-${index}`}
                  className="group overflow-hidden bg-white border /40 hover:border-accent-gold/50 transition-all duration-500 hover:shadow-lg animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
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
                    <div className="flex flex-wrap gap-2">
                      {hotel.amenities.slice(0, 3).map((amenity, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 bg-secondary text-muted-foreground"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                    <div className="pt-4 border-t ">
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        Por noite
                      </p>
                      <p className="text-2xl font-serif font-medium text-accent-gold">
                        ${hotel.price_per_night}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filteredHotels.length === 0 && (
              <div className="text-center py-20" data-testid="no-results">
                <p className="text-muted-foreground text-lg">Nenhum hotel encontrado com os filtros selecionados.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}