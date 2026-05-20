import { useState } from "react";
import { Bookmark, Star, MapPin } from "lucide-react";

export function Profile() {
  const [activeTab, setActiveTab] = useState<'salvos' | 'avaliados'>('salvos');

  const SAVED_PLACES = [
    { id: 1, name: "Café da Vila", category: "Café", rating: 4.9 },
    { id: 2, name: "Espaço Cultural Arte", category: "Cultura", rating: 4.8 },
  ];

  const REVIEWED_PLACES = [
    { id: 1, name: "Academia FitLife", category: "Academia", date: "Há 1 semana" },
  ];

  return (
    <div className="min-h-screen bg-sand-beige flex flex-col">
      {/* Header Profile */}
      <div className="bg-white rounded-b-[40px] pt-16 pb-8 px-6 shadow-sm flex flex-col items-center relative z-10">
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-sand-beige shadow-lg mb-4">
          <img 
            src="https://images.unsplash.com/photo-1562337404-3044c84ac061?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMGhhcHB5JTIwcGVyc29ufGVufDF8fHx8MTc3OTEwOTU0NHww&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="User Avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="text-2xl font-semibold text-deep-blue">João Silva</h1>
        <p className="text-deep-blue/60 font-medium text-sm">Membro desde Mai 2023</p>

        {/* Stats */}
        <div className="flex gap-8 mt-6 w-full justify-center">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-water-green">12</span>
            <span className="text-xs text-deep-blue/60 font-medium uppercase">Avaliações</span>
          </div>
          <div className="w-px h-10 bg-deep-blue/10" />
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-soft-coral">8</span>
            <span className="text-xs text-deep-blue/60 font-medium uppercase">Salvos</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 mt-6 flex gap-4">
        <button 
          onClick={() => setActiveTab('salvos')}
          className={`flex-1 py-3 rounded-xl font-semibold flex justify-center items-center gap-2 transition-colors ${
            activeTab === 'salvos' 
              ? 'bg-deep-blue text-white shadow-md' 
              : 'bg-white text-deep-blue/60 border border-deep-blue/5'
          }`}
        >
          <Bookmark className="w-4 h-4" /> Salvos
        </button>
        <button 
          onClick={() => setActiveTab('avaliados')}
          className={`flex-1 py-3 rounded-xl font-semibold flex justify-center items-center gap-2 transition-colors ${
            activeTab === 'avaliados' 
              ? 'bg-deep-blue text-white shadow-md' 
              : 'bg-white text-deep-blue/60 border border-deep-blue/5'
          }`}
        >
          <Star className="w-4 h-4" /> Avaliados
        </button>
      </div>

      {/* List */}
      <div className="px-6 mt-6 flex flex-col gap-4 pb-24">
        {activeTab === 'salvos' && SAVED_PLACES.map(place => (
          <div key={place.id} className="bg-white p-4 rounded-3xl shadow-sm flex items-center gap-4">
            <div className="w-16 h-16 bg-sand-beige rounded-2xl flex items-center justify-center text-deep-blue/40">
              <MapPin className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-deep-blue">{place.name}</h3>
              <p className="text-xs text-deep-blue/60 font-medium mt-1">{place.category}</p>
            </div>
            <div className="flex items-center gap-1 bg-yellow-400/20 px-2 py-1 rounded-lg">
              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-bold text-yellow-700">{place.rating}</span>
            </div>
          </div>
        ))}

        {activeTab === 'avaliados' && REVIEWED_PLACES.map(place => (
          <div key={place.id} className="bg-white p-4 rounded-3xl shadow-sm flex items-center gap-4">
            <div className="w-16 h-16 bg-water-green/20 rounded-2xl flex items-center justify-center text-water-green">
              <Star className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-deep-blue">{place.name}</h3>
              <p className="text-xs text-deep-blue/60 font-medium mt-1">Avaliado {place.date}</p>
            </div>
            <button className="text-xs font-semibold text-water-green bg-water-green/10 px-3 py-1.5 rounded-lg">
              Ver
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
