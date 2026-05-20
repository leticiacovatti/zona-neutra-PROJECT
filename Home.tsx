import { useNavigate } from "react-router";
import { ShieldCheck, ArrowRight } from "lucide-react";

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center bg-sand-beige overflow-hidden">
      {/* Organic Shapes Background */}
      <div className="absolute top-[-10%] left-[-20%] w-72 h-72 bg-water-green/20 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-soft-coral/20 rounded-full blur-3xl" />
      <div className="absolute top-[40%] right-[-20%] w-64 h-64 bg-deep-blue/5 rounded-full blur-2xl" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-sm">
        <div className="bg-white p-4 rounded-3xl shadow-sm mb-2 text-water-green">
          <ShieldCheck className="w-16 h-16" strokeWidth={1.5} />
        </div>
        
        <h1 className="text-4xl font-semibold text-deep-blue tracking-tight">
          Zona Neutra
        </h1>
        
        <p className="text-lg text-deep-blue/70 font-medium text-justify">Encontre espaços seguros e acolhedores para casais da comunidade LGBT+ em Maceió, Alagoas.</p>

        <button 
          onClick={() => navigate('/explore')}
          className="mt-8 flex items-center justify-center gap-2 w-full bg-deep-blue text-white py-4 px-8 rounded-full font-semibold shadow-lg shadow-deep-blue/20 active:scale-95 transition-transform"
        >
          Explorar Espaços
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
