import { useState } from 'react';
import { 
  Users, 
  MapPin, 
  Calendar, 
  Search, 
  CheckCircle2, 
  XCircle, 
  MoreVertical,
  ChevronRight,
  UserCheck,
  Smartphone,
  Download
} from 'lucide-react';

export default function MobilisationAdmin() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const engagements = [
    { id: 'E1', group: 'Association Song-Taaba', members: 45, date: '2026-06-25', chantier: 'Route Saaba', status: 'VALIDE' },
    { id: 'E2', group: 'Jeunesse de Gounghin', members: 120, date: '2026-06-30', chantier: 'Pont Mouhoun', status: 'EN_ATTENTE' },
    { id: 'E3', group: 'Lycée Marien N\'Gouabi', members: 85, date: '2026-07-05', chantier: 'Pavage Sya', status: 'VALIDE' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Engagements Citoyens</h1>
          <p className="text-slate-500 text-sm">Gestion des demandes de mobilisation et validation des certifications.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-6 py-3 bg-white text-slate-700 rounded-2xl font-bold border border-slate-100 shadow-sm hover:bg-slate-50">
            <Download className="w-5 h-5" />
            <span>Extraire Registre</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center space-x-6">
          <div className="w-14 h-14 bg-piste-green rounded-2xl flex items-center justify-center text-white shadow-xl shadow-piste-green/20">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Engagés</p>
            <p className="text-2xl font-black text-slate-800">12 450</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center space-x-6">
          <div className="w-14 h-14 bg-piste-yellow rounded-2xl flex items-center justify-center text-white shadow-xl shadow-piste-yellow/20">
            <Smartphone className="w-7 h-7" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Certificats Déjà Émis</p>
            <p className="text-2xl font-black text-slate-800">8 920</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center space-x-6">
          <div className="w-14 h-14 bg-piste-red rounded-2xl flex items-center justify-center text-white shadow-xl shadow-piste-red/20">
            <UserCheck className="w-7 h-7" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">En attente de validation</p>
            <p className="text-2xl font-black text-slate-800">142</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
          <h3 className="font-black text-slate-800 text-lg">Demandes d'engagement</h3>
          <div className="flex space-x-2">
            {['ALL', 'VALIDE', 'EN_ATTENTE'].map(f => (
              <button 
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeFilter === f ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="p-8 space-y-4">
          {engagements.filter(e => activeFilter === 'ALL' || e.status === activeFilter).map((e) => (
            <div key={e.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 group hover:shadow-xl hover:shadow-slate-200/50 transition-all">
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-white rounded-2xl border border-slate-200 flex items-center justify-center text-slate-300 font-black relative">
                  <Users className="w-6 h-6" />
                  <span className="absolute -top-2 -right-2 bg-piste-green/10 text-piste-green px-2 py-0.5 rounded-lg text-[9px] font-black border border-piste-green/20">#{e.id}</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 group-hover:text-piste-green transition-colors">{e.group}</h4>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center mt-1">
                    <Calendar className="w-3 h-3 mr-1 text-slate-300" /> {e.date} • <MapPin className="w-3 h-3 mx-1 text-slate-300" /> {e.chantier}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-between md:justify-end space-x-12 mt-6 md:mt-0 pt-6 md:pt-0 border-t md:border-t-0 border-slate-200">
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Membres</p>
                  <p className="font-black text-slate-800 tabular-nums">{e.members}</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                    e.status === 'VALIDE' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {e.status}
                  </span>
                  <div className="flex items-center space-x-1">
                    <button className="p-3 text-slate-300 hover:text-piste-green transition-colors"><CheckCircle2 className="w-5 h-5" /></button>
                    <button className="p-3 text-slate-300 hover:text-piste-red transition-colors"><XCircle className="w-5 h-5" /></button>
                    <button className="p-3 text-slate-300 hover:text-slate-800 transition-colors"><MoreVertical className="w-5 h-5" /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
