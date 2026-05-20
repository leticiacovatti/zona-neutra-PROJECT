import { Outlet, NavLink, useLocation } from "react-router";
import { Home, Map as MapIcon, User, PlusCircle } from "lucide-react";

export function Layout() {
  const location = useLocation();
  const hideBottomNav = location.pathname.startsWith('/place/') || location.pathname.startsWith('/review/');

  return (
    <div className="mx-auto min-h-screen w-full max-w-md bg-sand-beige text-deep-blue shadow-xl relative overflow-hidden flex flex-col">
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-20">
        <Outlet />
      </div>

      {!hideBottomNav && (
        <nav className="absolute bottom-0 w-full bg-white border-t border-deep-blue/10 px-6 py-4 flex justify-between items-center z-50 rounded-t-2xl shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-water-green' : 'text-deep-blue/40'}`
            }
          >
            <Home className="w-6 h-6" />
            <span className="text-[10px] font-medium">Início</span>
          </NavLink>
          
          <NavLink 
            to="/explore" 
            className={({ isActive }) => 
              `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-water-green' : 'text-deep-blue/40'}`
            }
          >
            <MapIcon className="w-6 h-6" />
            <span className="text-[10px] font-medium">Explorar</span>
          </NavLink>

          <NavLink 
            to="/add-review" 
            className={({ isActive }) => 
              `flex flex-col items-center gap-1 transition-colors relative -top-3 ${isActive ? 'text-deep-blue' : 'text-white'}`
            }
          >
            <div className="bg-water-green w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-water-green/30 border-4 border-white">
              <PlusCircle className="w-6 h-6 text-white" />
            </div>
            <span className="text-[10px] font-medium text-deep-blue/40 mt-1">Avaliar</span>
          </NavLink>

          <NavLink 
            to="/profile" 
            className={({ isActive }) => 
              `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-water-green' : 'text-deep-blue/40'}`
            }
          >
            <User className="w-6 h-6" />
            <span className="text-[10px] font-medium">Perfil</span>
          </NavLink>
        </nav>
      )}
    </div>
  );
}
