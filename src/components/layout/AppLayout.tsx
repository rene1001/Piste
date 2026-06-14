import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { 
  BarChart3, 
  Map as MapIcon, 
  LayoutDashboard, 
  HardHat, 
  Package, 
  Users, 
  ShieldCheck, 
  LogOut,
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import { useEffect } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function AppLayout() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      const savedUser = localStorage.getItem('piste_user');
      if (savedUser) {
        // Simple auto-login from local storage for demo
        useAuthStore.setState({ user: JSON.parse(savedUser), isAuthenticated: true });
      } else {
        navigate('/app/login');
      }
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) return null;

  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/app/dashboard' },
    { label: 'Chantiers', icon: MapIcon, path: '/app/chantiers' },
    { label: 'Ressources', icon: Package, path: '/app/ressources' },
    { label: 'Allocation', icon: TrendingDown, path: '/app/allocation' },
    { label: 'Mobilisation', icon: Users, path: '/app/mobilisation' },
    { label: 'Administration', icon: ShieldCheck, path: '/app/admin', role: 'ADMIN' },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col sticky top-0 h-screen">
        <div className="p-6">
          <Link to="/app" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-piste-green rounded flex items-center justify-center text-white font-bold">P</div>
            <div>
              <h1 className="text-lg font-bold text-white leading-none">PISTE</h1>
              <p className="text-[10px] text-piste-yellow font-bold tracking-widest uppercase">GESTION</p>
            </div>
          </Link>
        </div>

        <nav className="flex-grow px-4 pb-4 space-y-1">
          {menuItems.filter(item => !item.role || item.role === user.role).map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors group",
                location.pathname.startsWith(item.path) 
                  ? "bg-piste-green text-white" 
                  : "hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {location.pathname.startsWith(item.path) && (
                <ChevronRight className="w-4 h-4 ml-auto" />
              )}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center space-x-3 px-3 py-4 mb-4 bg-slate-800/50 rounded-xl">
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border-2 border-piste-green" />
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{user.name}</p>
              <p className="text-[10px] uppercase font-bold text-piste-yellow">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={() => {
              logout();
              navigate('/public');
            }}
            className="w-full flex items-center space-x-3 px-3 py-2 text-red-400 hover:bg-red-950/30 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-grow flex flex-col">
        <header className="h-16 bg-white border-b px-8 flex items-center justify-between sticky top-0 z-40">
          <h2 className="text-xl font-bold text-slate-800">
            {menuItems.find(i => location.pathname.startsWith(i.path))?.label || 'Espace Gestion'}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-white bg-piste-green flex items-center justify-center text-[10px] text-white font-bold">MB</div>
              <div className="w-8 h-8 rounded-full border-2 border-white bg-piste-yellow flex items-center justify-center text-[10px] text-white font-bold">AK</div>
            </div>
            <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-200">
              ● Système Synchronisé
            </div>
          </div>
        </header>
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
