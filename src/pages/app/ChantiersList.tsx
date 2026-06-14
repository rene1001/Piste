import { useState } from 'react';
import { useProjectStore } from '../../store/useProjectStore';
import { 
  Plus, 
  Search, 
  Map as MapIcon, 
  List as ListIcon, 
  LayoutGrid, 
  Filter, 
  MoreHorizontal, 
  Eye, 
  Edit3, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Download,
  MapPin
} from 'lucide-react';
import { Link } from 'react-router-dom';
import MapChantiers from '../../components/shared/MapChantiers';
import ChantierCard from '../../components/shared/ChantierCard';

export default function ChantiersList() {
  const { chantiers } = useProjectStore();
  const [view, setView] = useState<'LIST' | 'GRID' | 'MAP'>('LIST');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');

  const filteredChantiers = chantiers.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || 
                         c.location.region.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'ALL' || c.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher un chantier, une région..."
            className="w-full pl-12 pr-6 py-4 bg-white rounded-2xl border border-slate-100 shadow-sm outline-none focus:border-piste-green transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-100 flex items-center">
            <button 
              onClick={() => setView('LIST')}
              className={`p-2.5 rounded-xl transition-all ${view === 'LIST' ? 'bg-piste-green text-white' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <ListIcon className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setView('GRID')}
              className={`p-2.5 rounded-xl transition-all ${view === 'GRID' ? 'bg-piste-green text-white' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setView('MAP')}
              className={`p-2.5 rounded-xl transition-all ${view === 'MAP' ? 'bg-piste-green text-white' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <MapIcon className="w-5 h-5" />
            </button>
          </div>
          
          <button className="flex items-center space-x-2 px-5 py-3 bg-white text-slate-700 rounded-2xl font-bold border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          
          <Link 
            to="/app/chantiers/nouveau"
            className="flex items-center space-x-2 px-6 py-3 bg-piste-green text-white rounded-2xl font-bold hover:bg-piste-dark transition-all transform border border-transparent"
          >
            <Plus className="w-5 h-5" />
            <span>Nouveau</span>
          </Link>
        </div>
      </div>

      {/* View Switcher */}
      {view === 'MAP' && (
        <div className="h-[calc(100vh-280px)] min-h-[500px]">
          <MapChantiers chantiers={filteredChantiers} />
        </div>
      )}

      {view === 'GRID' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredChantiers.map(c => (
            <div key={c.id} className="relative group">
              <ChantierCard chantier={c} />
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Link to={`${c.id}/edit`} className="p-2 bg-white rounded-lg shadow-lg text-slate-600 hover:text-piste-green">
                  <Edit3 className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'LIST' && (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-400 text-[10px] uppercase font-black tracking-widest">
                  <th className="px-8 py-5">Chantier</th>
                  <th className="px-6 py-5 text-center">Status</th>
                  <th className="px-6 py-5">Progression</th>
                  <th className="px-6 py-5">Responsable</th>
                  <th className="px-6 py-5">Livraison</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredChantiers.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div>
                        <p className="font-bold text-slate-800 text-sm leading-tight">{c.title}</p>
                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tight flex items-center">
                          <MapPin className="w-2.5 h-2.5 mr-1 text-piste-green" />
                          {c.location.region}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase inline-block border ${
                        c.status === 'ACHEVE' ? 'bg-green-100 text-green-700 border-green-200' :
                        c.status === 'EN_COURS' ? 'bg-orange-100 text-orange-700 border-orange-200' :
                        c.status === 'ALERTE' ? 'bg-red-100 text-red-700 border-red-200' :
                        'bg-blue-100 text-blue-700 border-blue-200'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-3">
                        <div className="flex-grow bg-slate-100 h-1.5 rounded-full overflow-hidden w-24">
                          <div 
                            className={`h-full rounded-full ${c.progress > 80 ? 'bg-piste-green' : 'bg-piste-yellow'}`}
                            style={{ width: `${c.progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-black text-slate-600">{c.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-sm text-slate-600 font-medium">{c.manager}</td>
                    <td className="px-6 py-6 text-sm text-slate-400 font-bold tabular-nums">22/12/2025</td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Link to={c.id} className="p-2 text-slate-400 hover:text-piste-green transition-colors">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link to={`${c.id}/edit`} className="p-2 text-slate-400 hover:text-slate-800 transition-colors">
                          <Edit3 className="w-4 h-4" />
                        </Link>
                        <button className="p-2 text-slate-400 hover:text-slate-800 transition-colors">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="px-8 py-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs font-bold text-slate-400 uppercase">Affichage 1-{filteredChantiers.length} sur {chantiers.length}</p>
            <div className="flex items-center space-x-2">
              <button disabled className="p-2 rounded-xl border border-slate-200 text-slate-300">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-xl bg-piste-green text-white text-xs font-bold">1</button>
              <button className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:bg-white transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
