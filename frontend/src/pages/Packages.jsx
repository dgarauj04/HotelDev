import { useState, useEffect } from "react";
import { Search, SlidersHorizontal, Star, Clock } from "lucide-react";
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
import { initializeData, getAllPackages, searchPackages } from "../utils/localStorageUtils";

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [filteredPackages, setFilteredPackages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [minRating, setMinRating] = useState(0);
  const [maxDuration, setMaxDuration] = useState(30);

  useEffect(() => {
    initializeData();
    const allPackages = getAllPackages();
    setPackages(allPackages);
    setFilteredPackages(allPackages);
  }, []);

  useEffect(() => {
    applyFilters();
  }, [packages, searchTerm, priceRange, minRating, maxDuration]);

  const applyFilters = () => {
    let filtered = searchTerm ? searchPackages(searchTerm) : [...packages];

    filtered = filtered.filter(
      (pkg) => pkg.price >= priceRange[0] && pkg.price <= priceRange[1]
    );

    if (minRating > 0) {
      filtered = filtered.filter((pkg) => pkg.rating >= minRating);
    }

    if (maxDuration < 30) {
      filtered = filtered.filter((pkg) => pkg.duration_days <= maxDuration);
    }

    setFilteredPackages(filtered);
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-serif font-medium tracking-tight mb-4">
            Pacotes de Viagem
          </h1>
          <p className="text-lg font-light text-muted-foreground max-w-2xl mx-auto">
            Jornadas cuidadosamente planejadas para experiências inesquecíveis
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
                      placeholder="Nome ou destino"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      data-testid="search-input"
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                    Preço: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <Slider
                    min={0}
                    max={10000}
                    step={500}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    data-testid="price-slider"
                    className="mt-4"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                    Duração Máxima: {maxDuration === 30 ? "Todas" : `${maxDuration} dias`}
                  </label>
                  <Slider
                    min={5}
                    max={30}
                    step={1}
                    value={[maxDuration]}
                    onValueChange={(val) => setMaxDuration(val[0])}
                    data-testid="duration-slider"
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
                {filteredPackages.length} {filteredPackages.length === 1 ? "pacote encontrado" : "pacotes encontrados"}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {filteredPackages.map((pkg, index) => (
                <Link
                  key={pkg.id}
                  to={`/packages/${pkg.id}`}
                  data-testid={`package-item-${index}`}
                  className="group overflow-hidden bg-white border /40 hover:border-accent-gold/50 transition-all duration-500 hover:shadow-lg animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="overflow-hidden h-80">
                      <img
                        src={pkg.image_url}
                        alt={pkg.name}
                        className="w-full h-full object-cover image-hover"
                      />
                    </div>
                    <div className="p-8 space-y-4 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs uppercase tracking-widest text-accent-gold flex items-center gap-2">
                            <Clock size={14} />
                            {pkg.duration_days} Dias
                          </span>
                          <div className="flex items-center space-x-1">
                            <Star size={14} className="text-accent-gold fill-accent-gold" />
                            <span className="text-sm font-medium">{pkg.rating}</span>
                          </div>
                        </div>
                        <h3 className="text-3xl font-serif font-medium mb-3">{pkg.name}</h3>
                        <p className="text-muted-foreground font-light leading-relaxed mb-4">
                          {pkg.description}
                        </p>
                        <div className="space-y-2">
                          <p className="text-xs uppercase tracking-widest text-muted-foreground">
                            Incluído:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {pkg.inclusions.slice(0, 4).map((inclusion, i) => (
                              <span
                                key={i}
                                className="text-xs px-3 py-1 bg-secondary text-muted-foreground"
                              >
                                {inclusion}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="pt-4 border-t  flex items-end justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-widest text-muted-foreground">
                            A partir de
                          </p>
                          <p className="text-3xl font-serif font-medium text-accent-gold">
                            ${pkg.price}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filteredPackages.length === 0 && (
              <div className="text-center py-20" data-testid="no-results">
                <p className="text-muted-foreground text-lg">Nenhum pacote encontrado com os filtros selecionados.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
