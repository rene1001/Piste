import { useProjectStore } from '../../store/useProjectStore';
import ChantierCard from '../../components/shared/ChantierCard';
import { Search, Filter, Map as MapIcon, LayoutGrid } from 'lucide-react';
import { useState } from 'react';

export default function PublicChantiers() {
  const { chantiers } = useProjectStore();
  const [filter, setFilter] = useState('ALL');

  const filteredChantiers = filter === 'ALL' 
    ? chantiers 
    : chantiers.filter(c => c.status === filter);

  return (
    <div className="py-12 bg-piste-gray/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-6 md:space-y-0">
          <div>
            <h1 className="text-4xl font-black text-slate-800 mb-2">Référentiel des Chantiers</h1>
            <p className="text-slate-500">Consultez l'ensemble des projets menés par le Génie Militaire sur le territoire.</p>
          </div>
          
          <div className="flex items-center space-x-2 bg-white p-1 rounded-xl shadow-sm border border-slate-100">
            {['ALL', 'EN_COURS', 'ACHEVE', 'PROGRAMME'].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  filter === s ? 'bg-piste-green text-white shadow-lg shadow-piste-green/20' : 'text-slate-400 hover:text-piste-green'
                }`}
              >
                {s === 'ALL' ? 'Touts' : s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredChantiers.map((chantier) => (
            <ChantierCard key={chantier.id} chantier={chantier} />
          ))}
        </div>
      </div>
    </div>
  );
}
