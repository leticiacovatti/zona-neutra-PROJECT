import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, MapPin, Coffee, Utensils, Dumbbell, Palette } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const CATEGORIES = [
  { id: "cafes", label: "Cafés", icon: Coffee },
  { id: "restaurantes", label: "Restaurantes", icon: Utensils },
  { id: "academias", label: "Academias", icon: Dumbbell },
  { id: "cultura", label: "Cultura", icon: Palette },
];

const MOCK_PINS = [
  { id: "1", x: "35%", y: "40%", status: "acolhedor", type: "cafes" },
  { id: "2", x: "60%", y: "30%", status: "neutro", type: "restaurantes" },
  { id: "3", x: "45%", y: "65%", status: "observacao", type: "academias" },
  { id: "4", x: "70%", y: "55%", status: "acolhedor", type: "cultura" },
  { id: "5", x: "25%", y: "70%", status: "acolhedor", type: "cafes" },
];

export function Explore() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const getPinColor = (status: string) => {
    switch(status) {
      case "acolhedor": return "bg-water-green border-white";
      case "neutro": return "bg-yellow-400 border-white";
      case "observacao": return "bg-soft-coral border-white";
      default: return "bg-gray-400 border-white";
    }
  };

  const filteredPins = activeCategory 
    ? MOCK_PINS.filter(pin => pin.type === activeCategory)
    : MOCK_PINS;

  return (
    <div className="flex flex-col h-screen bg-sand-beige">
      {/* Header / Search */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm z-10 rounded-b-3xl">
        <h2 className="text-2xl font-semibold text-deep-blue mb-4">Explorar Maceió</h2>
        <div className="relative flex items-center w-full h-12 rounded-full bg-sand-beige px-4">
          <Search className="w-5 h-5 text-deep-blue/40" />
          <input 
            type="text" 
            placeholder="Buscar por nome ou região..." 
            className="w-full bg-transparent border-none outline-none pl-3 text-deep-blue placeholder:text-deep-blue/40 font-medium"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto mt-6 pb-2 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(isActive ? null : cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap transition-colors border ${
                  isActive 
                    ? 'bg-deep-blue text-white border-deep-blue' 
                    : 'bg-white text-deep-blue border-deep-blue/10 hover:bg-sand-beige'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{cat.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Map View */}
      <div className="relative flex-1 bg-[#e0e7df] overflow-hidden">
        {/* Fake Map Image Placeholder */}
        <img 
          src="https://images.unsplash.com/photo-1584972191378-d70853fc47fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwbWFwJTIwb3ZlcnZpZXd8ZW58MXx8fHwxNzc5MDk2MDgwfDA&ixlib=rb-4.1.0&q=80&w=1080" 
          alt="Mapa de Maceió" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply"
        />

        {/* Legend */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-2xl p-3 shadow-md border border-white z-10 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-water-green border border-white" />
            <span className="text-xs font-medium text-deep-blue">Acolhedor</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-400 border border-white" />
            <span className="text-xs font-medium text-deep-blue">Neutro</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-soft-coral border border-white" />
            <span className="text-xs font-medium text-deep-blue">Em observação</span>
          </div>
        </div>

        {/* Pins */}
        {filteredPins.map((pin) => (
          <button
            key={pin.id}
            onClick={() => navigate(`/place/${pin.id}`)}
            className="absolute transform -translate-x-1/2 -translate-y-full hover:scale-110 active:scale-95 transition-transform"
            style={{ left: pin.x, top: pin.y }}
          >
            <div className="relative">
              <div className={`w-8 h-8 rounded-full border-[3px] shadow-lg flex items-center justify-center ${getPinColor(pin.status)}`}>
                <MapPin className="w-4 h-4 text-white" fill="currentColor" />
              </div>
              <div className={`w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] absolute left-1/2 -translate-x-1/2 bottom-[-6px] ${
                pin.status === 'acolhedor' ? 'border-t-water-green' : pin.status === 'neutro' ? 'border-t-yellow-400' : 'border-t-soft-coral'
              }`} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
