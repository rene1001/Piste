import { useProjectStore } from '../../store/useProjectStore';
import { useAuthStore } from '../../store/useAuthStore';
import { mockKPIs } from '../../mocks/kpis';
import { 
  Plus, 
  MapPin, 
  AlertTriangle, 
  TrendingUp, 
  ArrowUpRight,
  Clock,
  ExternalLink,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCounter from '../../components/shared/StatCounter';
import MapChantiers from '../../components/shared/MapChantiers';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

export default function Dashboard() {
  const { chantiers } = useProjectStore();
  const { user } = useAuthStore();

  const activeProjects = chantiers.filter(c => c.status === 'EN_COURS');
  const alertProjects = chantiers.filter(c => c.status === 'ALERTE');

  const chartData = [
    { day: 'Lun', km: 1.2 },
    { day: 'Mar', km: 2.5 },
    { day: 'Mer', km: 2.1 },
    { day: 'Jeu', km: 3.4 },
    { day: 'Ven', km: 4.8 },
    { day: 'Sam', km: 3.9 },
    { day: 'Dim', km: 1.5 },
  ];

  const recentActions = [
    { id: 1, user: 'Sgt. Bamogo', action: 'Validation saisie terrain', target: 'Route Saaba', time: '10 min ago', color: 'bg-green-500' },
    { id: 2, user: 'Cpt. Konaté', action: 'Allocation ressources', target: 'Pont Mouhoun', time: '1h ago', color: 'bg-piste-yellow' },
    { id: 3, user: 'Lt. Col. Zongo', action: 'Nouveau chantier créé', target: 'Pavage Sya', time: '3h ago', color: 'bg-blue-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header with Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">Bonjour, {user?.name.split(' ')[1]} !</h1>
          <p className="text-slate-500 text-sm">Fin de semaine active : {activeProjects.length} chantiers en pleine exécution.</p>
        </div>
        <Link 
          to="/app/chantiers/nouveau"
          className="flex items-center space-x-2 px-6 py-3 bg-piste-green text-white rounded-2xl font-bold hover:bg-piste-dark transition-all transform hover:scale-[1.02] shadow-lg shadow-piste-green/20"
        >
          <Plus className="w-5 h-5" />
          <span>Nouveau Chantier</span>
        </Link>
      </div>

      {/* Grid Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCounter value={activeProjects.length} label="En cours" suffix="" icon={<Loader2 className="animate-spin-slow" />} />
        <StatCounter value={mockKPIs.tauxAvancementMoyen} label="Avancement moyen" unit="%" icon={<TrendingUp />} />
        <StatCounter value={alertProjects.length} label="Alertes actives" suffix="" icon={<AlertTriangle className="text-piste-red" />} />
        <StatCounter value={12450} label="Mobilisés" icon={<Clock />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black text-slate-800 text-lg flex items-center">
                <TrendingUp className="w-5 h-5 mr-3 text-piste-green" />
                Performance de production (km/jour)
              </h3>
              <select className="bg-slate-50 border-none rounded-xl text-xs font-bold p-2 outline-none">
                <option>Cette semaine</option>
                <option>Mois dernier</option>
              </select>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorKm" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2D6A4F" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#2D6A4F" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="km" stroke="#2D6A4F" strokeWidth={4} fillOpacity={1} fill="url(#colorKm)" dot={{ r: 4, fill: '#2D6A4F', strokeWidth: 2, stroke: '#fff' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* List mini active */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="font-black text-slate-800 text-lg mb-6">Chantiers critiques</h3>
              <div className="space-y-4">
                {alertProjects.concat(activeProjects).slice(0, 3).map(c => (
                  <Link key={c.id} to={`/app/chantiers/${c.id}`} className="flex items-center space-x-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      c.status === 'ALERTE' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                    }`}>
                      {c.status === 'ALERTE' ? <AlertTriangle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                    </div>
                    <div className="overflow-hidden flex-grow">
                      <h4 className="font-bold text-sm text-slate-800 truncate">{c.title}</h4>
                      <p className="text-[10px] uppercase font-bold text-slate-400">{c.location.region} • {c.progress}% avancement</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Resources shortcut */}
            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-piste-green rounded-full -mr-16 -mt-16 opacity-20 blur-2xl"></div>
              <h3 className="font-black text-lg mb-2 relative z-10">Ressources critiques</h3>
              <p className="text-slate-400 text-xs mb-6 relative z-10">3 stocks en dessous du seuil d'alerte.</p>
              
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center px-4 py-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-sm font-medium">Bitume 60/70</span>
                  <span className="text-xs font-black text-red-400">12t Restantes</span>
                </div>
                <div className="flex justify-between items-center px-4 py-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-sm font-medium">Gasoil</span>
                  <span className="text-xs font-black text-red-400">1.2k L Restants</span>
                </div>
                <Link to="/app/ressources" className="flex items-center justify-center space-x-2 w-full py-4 bg-piste-green text-white rounded-xl font-bold mt-4 text-sm hover:bg-piste-dark transition-colors">
                  <span>Gérer l'inventaire</span>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Status */}
        <div className="space-y-8">
          <div className="h-80 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden relative">
            <h3 className="absolute top-6 left-6 font-black text-slate-800 text-sm z-30 flex items-center bg-white/80 backdrop-blur px-3 py-1.5 rounded-full border">
              <MapPin className="w-3 h-3 mr-2 text-piste-green" /> Vue Spatiale
            </h3>
            <MapChantiers chantiers={chantiers} interactive={false} zoom={6} />
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black text-slate-800 text-lg">Activités récentes</h3>
              <span className="w-2 h-2 bg-piste-green rounded-full animate-pulse"></span>
            </div>
            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
              {recentActions.map((action) => (
                <div key={action.id} className="relative flex items-start space-x-4">
                  <div className={`w-6 h-6 rounded-full border-4 border-white shadow-sm shrink-0 flex items-center justify-center relative z-10 ${action.color}`}></div>
                  <div>
                    <p className="text-sm text-slate-800">
                      <span className="font-bold">{action.user}</span> • {action.action}
                    </p>
                    <p className="text-xs text-piste-green font-bold"># {action.target}</p>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold">{action.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 bg-slate-50 text-slate-500 rounded-2xl font-bold text-xs hover:bg-slate-100 transition-colors uppercase tracking-widest">
              Journal d'audit complet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
