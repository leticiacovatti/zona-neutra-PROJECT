import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, MapPin, Star } from "lucide-react";

const MOCK_PLACES = [
  { id: "1", name: "Café da Vila", category: "Café e Confeitaria", rating: 4.9 },
  { id: "2", name: "Espaço Cultural Arte", category: "Cultura", rating: 4.8 },
  { id: "3", name: "Academia FitLife", category: "Academia", rating: 4.5 },
];

export function AddReview() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPlaces = MOCK_PLACES.filter(place => 
    place.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    place.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-sand-beige">
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm rounded-b-3xl z-10 relative">
        <h1 className="text-2xl font-semibold text-deep-blue mb-2">Avaliar um Local</h1>
        <p className="text-sm text-deep-blue/60 font-medium mb-6">Encontre o estabelecimento que você deseja avaliar ou adicione um novo.</p>
        
        <div className="relative flex items-center w-full h-12 rounded-full bg-sand-beige px-4">
          <Search className="w-5 h-5 text-deep-blue/40" />
          <input 
            type="text" 
            placeholder="Buscar estabelecimento..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent border-none outline-none pl-3 text-deep-blue placeholder:text-deep-blue/40 font-medium"
          />
        </div>
      </div>

      <div className="flex-1 px-6 pt-6 pb-24 overflow-y-auto">
        <h2 className="text-sm font-semibold text-deep-blue/60 mb-4 uppercase tracking-wider">Lugares Próximos</h2>
        
        <div className="flex flex-col gap-4">
          {filteredPlaces.map(place => (
            <button
              key={place.id}
              onClick={() => navigate(`/review/${place.id}`)}
              className="bg-white p-4 rounded-3xl shadow-sm flex items-center gap-4 text-left active:scale-95 transition-transform border border-deep-blue/5"
            >
              <div className="w-14 h-14 bg-sand-beige rounded-2xl flex items-center justify-center text-deep-blue/40 flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-deep-blue">{place.name}</h3>
                <p className="text-xs text-deep-blue/60 font-medium mt-1">{place.category}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-water-green/10 flex items-center justify-center text-water-green">
                <Star className="w-4 h-4" />
              </div>
            </button>
          ))}

          {filteredPlaces.length === 0 && (
            <div className="text-center py-10">
              <p className="text-deep-blue/60 font-medium mb-4">Nenhum local encontrado com "{searchTerm}".</p>
              <button 
                onClick={() => {}}
                className="bg-deep-blue text-white py-3 px-6 rounded-full font-semibold shadow-md active:scale-95 transition-transform"
              >
                Cadastrar Novo Local
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
