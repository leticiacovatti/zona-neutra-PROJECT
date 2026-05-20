import { useNavigate, useParams } from "react-router";
import { ChevronLeft, ShieldCheck, MapPin, Clock, Heart, MessageCircle, Star } from "lucide-react";
import { useState } from "react";

const REVIEWS = [
  { id: 1, author: "Lucas M.", text: "Ambiente confortável para casais LGBT+, ninguém ficou encarando.", rating: 5, date: "Há 2 dias" },
  { id: 2, author: "Ana & Clara", text: "Funcionários respeitosos, usaram os pronomes corretos. Banheiros neutros disponíveis.", rating: 5, date: "Há 1 semana" },
];

export function PlaceDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-sand-beige pb-24">
      {/* Header Image & Actions */}
      <div className="relative h-72 w-full">
        <img 
          src="https://images.unsplash.com/photo-1739723745132-97df9db49db2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMGludGVyaW9yfGVufDF8fHx8MTc3OTEwNzc1M3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Café"
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/60 to-transparent" />
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-12 left-6 w-10 h-10 bg-white/20 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center text-white active:scale-95"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button 
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-12 right-6 w-10 h-10 bg-white/20 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center text-white active:scale-95 transition-colors"
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-soft-coral text-soft-coral' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="relative -mt-6 bg-sand-beige rounded-t-3xl px-6 pt-8 flex-1">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-semibold text-deep-blue">Café da Vila</h1>
            <p className="text-deep-blue/60 font-medium mt-1">Café e Confeitaria</p>
          </div>
          <div className="flex flex-col items-center justify-center bg-water-green/20 text-water-green p-2 rounded-xl">
            <ShieldCheck className="w-8 h-8" />
            <span className="text-[10px] font-bold mt-1 uppercase">Acolhedor</span>
          </div>
        </div>

        {/* Info Cards */}
        <div className="flex flex-col gap-3 mb-8">
          <div className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm border border-deep-blue/5">
            <div className="bg-sand-beige p-2 rounded-full">
              <MapPin className="w-5 h-5 text-deep-blue/60" />
            </div>
            <span className="text-sm text-deep-blue font-medium">Rua das Árvores, 123 - Ponta Verde</span>
          </div>
          <div className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm border border-deep-blue/5">
            <div className="bg-sand-beige p-2 rounded-full">
              <Clock className="w-5 h-5 text-deep-blue/60" />
            </div>
            <span className="text-sm text-deep-blue font-medium">Aberto agora • Fecha às 20h</span>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-deep-blue">Avaliações da Comunidade</h2>
          <div className="flex items-center gap-1">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-deep-blue">4.9</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 mb-10">
          {REVIEWS.map(review => (
            <div key={review.id} className="bg-white p-4 rounded-3xl shadow-sm border border-deep-blue/5">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-water-green/30 rounded-full flex items-center justify-center text-water-green font-bold text-sm">
                    {review.author[0]}
                  </div>
                  <span className="font-semibold text-deep-blue text-sm">{review.author}</span>
                </div>
                <span className="text-xs text-deep-blue/40 font-medium">{review.date}</span>
              </div>
              <p className="text-deep-blue/80 text-sm leading-relaxed">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Floating Action Button for Review */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md px-6">
          <button 
            onClick={() => navigate(`/review/${id || '1'}`)}
            className="w-full bg-deep-blue text-white py-4 px-6 rounded-full font-semibold shadow-xl shadow-deep-blue/20 flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <MessageCircle className="w-5 h-5" />
            Avaliar Experiência
          </button>
        </div>
      </div>
    </div>
  );
}
