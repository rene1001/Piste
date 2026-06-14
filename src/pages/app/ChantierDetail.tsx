import { useParams, Link } from 'react-router-dom';
import { useProjectStore } from '../../store/useProjectStore';
import { 
  ArrowLeft, 
  Settings, 
  MapPin, 
  Clock, 
  Users, 
  TrendingUp, 
  Camera, 
  CheckCircle2, 
  AlertTriangle,
  MoreVertical,
  Edit2,
  CalendarDays,
  FileText,
  Package
} from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import MapChantiers from '../../components/shared/MapChantiers';

export default function ChantierDetail() {
  const { id } = useParams();
  const { chantiers, updateStatus } = useProjectStore();
  const chantier = chantiers.find(c => c.id === id);
  const [activeTab, setActiveTab] = useState('AVANCEMENT');

  if (!chantier) return <div>Chantier non trouvé</div>;

  const tabs = [
    { id: 'AVANCEMENT', label: 'Suivi Terrain', icon: TrendingUp },
    { id: 'RESSOURCES', label: 'Ressources', icon: Users },
    { id: 'ALERTS', label: 'Alertes', icon: AlertTriangle },
    { id: 'LOGS', label: 'Historique', icon: FileText },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/app/chantiers" className="p-2 bg-white rounded-xl border border-slate-100 text-slate-400 hover:text-slate-600">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center space-x-3 mb-1">
              <h1 className="text-2xl font-black text-slate-800">{chantier.title}</h1>
              <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase inline-block border ${
                chantier.status === 'ACHEVE' ? 'bg-green-100 text-green-700 border-green-200' :
                chantier.status === 'EN_COURS' ? 'bg-orange-100 text-orange-700 border-orange-200' :
                'bg-blue-100 text-blue-700 border-blue-200'
              }`}>
                {chantier.status}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center">
              <MapPin className="w-3 h-3 mr-1 text-piste-green" />
              {chantier.location.region} • Réf: #{chantier.id.toUpperCase()}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-5 py-2.5 bg-white text-slate-700 rounded-2xl font-bold border border-slate-100 shadow-sm hover:bg-slate-50">
            <Settings className="w-4 h-4" />
            <span>Paramètres</span>
          </button>
          <Link to="edit" className="flex items-center space-x-2 px-6 py-2.5 bg-piste-green text-white rounded-2xl font-bold hover:bg-piste-dark transition-all shadow-lg shadow-piste-green/20">
            <Edit2 className="w-4 h-4" />
            <span>Modifier</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Status Tabs */}
          <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === tab.id 
                    ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10' 
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8">
            {activeTab === 'AVANCEMENT' && (
              <div className="space-y-10">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-slate-800 text-lg">Saisie d'avancement terrain</h3>
                  <p className="text-xs font-bold text-slate-400 uppercase">Dernière mise à jour: Il y a 10 minutes</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <label className="text-sm font-bold text-slate-700">Progression Globale</label>
                        <span className="text-2xl font-black text-piste-green">{chantier.progress}%</span>
                      </div>
                      <input 
                        type="range" 
                        className="w-full h-3 bg-slate-100 rounded-full appearance-none cursor-pointer accent-piste-green"
                        defaultValue={chantier.progress}
                      />
                      <div className="flex justify-between mt-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                        <span>Lancement</span>
                        <span>Livraison</span>
                      </div>
                    </div>

                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                      <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Preuve de passage</h4>
                      <div className="aspect-video bg-white rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 group cursor-pointer hover:border-piste-green transition-all">
                        <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                          <Camera className="w-6 h-6" />
                        </div>
                        <p className="text-[10px] font-bold uppercase">Ajouter photo géolocalisée</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Tâches en cours</h4>
                    <div className="space-y-3">
                      {['Fondations & Terrassement', 'Approvisionnement Granulats', 'Pavage Zone A'].map((task, i) => (
                        <div key={i} className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${i === 0 ? 'bg-piste-green text-white' : 'bg-white text-slate-300'}`}>
                            {i === 0 ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                          </div>
                          <span className="text-sm font-bold text-slate-700 flex-grow">{task}</span>
                          <span className="text-xs font-black text-slate-400">{i === 0 ? '100%' : '20%'}</span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full py-4 border-2 border-dashed border-slate-200 text-slate-400 text-xs font-bold rounded-2xl uppercase hover:border-piste-green hover:text-piste-green transition-all">
                      Ajouter une tâche
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'RESSOURCES' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-black text-slate-800 text-lg">Consommation des ressources</h3>
                  <button className="text-xs font-black text-piste-green uppercase tracking-widest hover:underline">Demander réapprovisionnement</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chantier.resources.map(r => (
                    <div key={r.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400">
                          <Package className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{r.label}</p>
                          <p className="text-[10px] text-slate-400 uppercase font-black">{r.unit}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-black text-slate-800 tabular-nums">{r.quantity}</p>
                        <p className="text-[9px] font-black text-piste-green uppercase">Stock suffisant</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <div className="h-64 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden relative">
            <h3 className="absolute top-4 left-4 z-40 bg-white px-3 py-1 rounded-full text-[10px] font-black border border-slate-100">Vue Satellite</h3>
            <MapChantiers chantiers={[chantier]} center={[chantier.location.lat, chantier.location.lng]} zoom={15} interactive={false} />
          </div>

          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white">
            <h3 className="font-black text-lg mb-6">Informations clefs</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Users className="w-5 h-5 text-piste-yellow shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Brigade affectée</p>
                  <p className="text-sm font-black">2ème Compagnie du Génie (Bobo)</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CalendarDays className="w-5 h-5 text-piste-yellow shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Période d'exécution</p>
                  <p className="text-sm font-black text-white">{chantier.startDate} — {chantier.endDate}</p>
                </div>
              </div>
            </div>
            <div className="mt-10 p-6 bg-white/5 rounded-3xl border border-white/5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-black text-slate-400 uppercase">Budget utilisé</span>
                <span className="text-xs font-black text-piste-green">63%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-piste-green w-[63%]"></div>
              </div>
              <p className="mt-4 text-xl font-black">{(chantier.kpis.expended / 1000000).toLocaleString()}M <span className="text-xs text-slate-400">FCFA</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


