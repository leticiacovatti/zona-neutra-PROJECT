import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, Star, ThumbsUp, ThumbsDown, CheckCircle2 } from "lucide-react";

export function ReviewExperience() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean | null>>({
    comfortable: null,
    welcoming: null,
    return: null,
    recommend: null
  });
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (question: string, value: boolean) => {
    setAnswers(prev => ({ ...prev, [question]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      navigate(-1);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-water-green flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-6 rounded-full mb-6">
          <CheckCircle2 className="w-16 h-16 text-water-green" />
        </div>
        <h1 className="text-3xl font-semibold text-white mb-2">Avaliação Enviada!</h1>
        <p className="text-white/80 font-medium">Sua experiência ajuda a construir uma cidade mais segura para todos nós.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand-beige flex flex-col">
      <div className="px-6 pt-12 pb-4 bg-white rounded-b-3xl shadow-sm flex items-center gap-4 z-10 relative">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-sand-beige rounded-full flex items-center justify-center text-deep-blue active:scale-95"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold text-deep-blue">Avaliar Experiência</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pt-6 pb-24">
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          
          {/* Rating */}
          <div className="bg-white p-6 rounded-3xl shadow-sm">
            <h2 className="font-semibold text-deep-blue mb-4 text-center">Como foi sua experiência geral?</h2>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="active:scale-90 transition-transform"
                >
                  <Star className={`w-10 h-10 ${rating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Questions */}
          <div className="bg-white p-6 rounded-3xl shadow-sm flex flex-col gap-6">
            {[
              { id: 'comfortable', text: 'Você se sentiu confortável?' },
              { id: 'welcoming', text: 'O ambiente parecia acolhedor?' },
              { id: 'return', text: 'Você voltaria ao local?' },
              { id: 'recommend', text: 'Recomendaria para outros casais LGBT+?' }
            ].map((q) => (
              <div key={q.id} className="flex flex-col gap-3">
                <span className="font-medium text-deep-blue text-sm">{q.text}</span>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => handleAnswer(q.id, true)}
                    className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 border transition-colors ${
                      answers[q.id] === true 
                        ? 'bg-water-green/20 border-water-green text-water-green' 
                        : 'bg-sand-beige border-transparent text-deep-blue/60'
                    }`}
                  >
                    <ThumbsUp className="w-5 h-5" /> Sim
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAnswer(q.id, false)}
                    className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-2 border transition-colors ${
                      answers[q.id] === false 
                        ? 'bg-soft-coral/20 border-soft-coral text-soft-coral' 
                        : 'bg-sand-beige border-transparent text-deep-blue/60'
                    }`}
                  >
                    <ThumbsDown className="w-5 h-5" /> Não
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Comment */}
          <div className="bg-white p-6 rounded-3xl shadow-sm">
            <h2 className="font-semibold text-deep-blue mb-4">Deseja detalhar mais? (Opcional)</h2>
            <textarea
              placeholder="Escreva como você se sentiu, como os funcionários agiram, etc..."
              className="w-full h-32 bg-sand-beige rounded-2xl p-4 text-deep-blue placeholder:text-deep-blue/40 border-none outline-none resize-none"
            />
          </div>

          <button 
            type="submit"
            disabled={rating === 0}
            className="w-full bg-deep-blue text-white py-4 rounded-full font-semibold shadow-lg disabled:opacity-50 disabled:shadow-none active:scale-95 transition-all"
          >
            Enviar Avaliação
          </button>
        </form>
      </div>
    </div>
  );
}
