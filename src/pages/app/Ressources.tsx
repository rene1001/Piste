import { useProjectStore } from '../../store/useProjectStore';
import { Package, Truck, Droplets, HardHat, AlertTriangle, ArrowUpRight, TrendingUp, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function Ressources() {
  const { stocks } = useProjectStore();

  const consumptionData = [
    { name: 'Jan', val: 4000 },
    { name: 'Feb', val: 3000 },
    { name: 'Mar', val: 2000 },
    { name: 'Apr', val: 2780 },
    { name: 'May', val: 1890 },
    { name: 'Jun', val: 2390 },
  ];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Registre des Ressources</h1>
          <p className="text-slate-500 text-sm">Gestion des stocks centraux et affectations sur chantier.</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-6 py-3 bg-white text-slate-700 rounded-2xl font-bold border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors">
            Nouvelle Entrée
          </button>
          <button className="px-6 py-3 bg-piste-green text-white rounded-2xl font-bold hover:bg-piste-dark transition-all shadow-lg shadow-piste-green/20">
            Inventaire
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Inventory List */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex items-center justify-between">
            <h3 className="font-black text-slate-800">État des stocks</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Rechercher..." className="pl-10 pr-4 py-2 bg-slate-50 rounded-xl text-xs outline-none focus:ring-2 focus:ring-piste-green/20 border-none transition-all" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-[10px] uppercase font-black text-slate-400 tracking-widest border-b border-slate-100">
                  <th className="px-8 py-5">Ressource</th>
                  <th className="px-6 py-5">Catégorie</th>
                  <th className="px-6 py-5">Quantité</th>
                  <th className="px-6 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Alerte</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {stocks.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500">
                          {item.category === 'Construction' ? <Package className="w-5 h-5" /> : 
                           item.category === 'Carburant' ? <Droplets className="w-5 h-5" /> : 
                           <Truck className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{item.label}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">{item.unit}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-sm text-slate-600 font-medium">{item.category}</td>
                    <td className="px-6 py-6 text-sm font-black text-slate-800 tabular-nums">
                      {item.quantity.toLocaleString()}
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center">
                        <div className={`w-2 h-2 rounded-full mr-2 ${item.quantity < item.minThreshold ? 'bg-piste-red' : 'bg-piste-green'}`}></div>
                        <span className="text-[10px] font-black uppercase text-slate-400">
                          {item.quantity < item.minThreshold ? 'Critique' : 'Optimal'}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="text-piste-green font-bold text-xs hover:underline">Paramétrer</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar Analytics */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="font-black text-slate-800 mb-6 uppercase tracking-widest text-[10px]">Analytique de consommation</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={consumptionData}>
                  <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                    {consumptionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 5 ? '#2D6A4F' : '#e2e8f0'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 p-4 bg-piste-green/5 rounded-2xl border border-piste-green/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Tendance Mensuelle</p>
                <p className="text-xl font-black text-piste-green">+12.4%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-piste-green/30" />
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white">
            <div className="w-12 h-12 bg-piste-yellow text-slate-900 rounded-2xl flex items-center justify-center mb-6">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Alertes Logistiques</h3>
            <p className="text-slate-400 text-sm mb-6">3 chantiers ont signalé des retards d'approvisionnement en granulats.</p>
            <div className="space-y-3">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
                <span className="text-xs font-bold">Saaba - Bitume</span>
                <span className="text-[10px] font-black text-piste-yellow">Urgent</span>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between">
                <span className="text-xs font-bold">Fada - Pavés</span>
                <span className="text-[10px] font-black text-slate-400">Normal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
