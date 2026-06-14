import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { 
  Users, 
  Settings, 
  ShieldCheck, 
  Database, 
  Map as MapIcon, 
  Download,
  Plus,
  Edit2,
  Trash2,
  Lock,
  ChevronRight
} from 'lucide-react';

export default function Admin() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('USERS');

  const adminTabs = [
    { id: 'USERS', label: 'Utilisateurs', icon: Users },
    { id: 'ROLES', label: 'Rôles & Permissions', icon: Lock },
    { id: 'NOMENCLATURE', label: 'Nomenclatures', icon: Database },
    { id: 'SYSTEM', label: 'Configuration', icon: Settings },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Administration Système</h1>
          <p className="text-slate-500 text-sm">Gestion des habilitations, paramètres globaux et référentiels.</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-all">
          <Download className="w-5 h-5" />
          <span>Exporter Logs</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-2">
          {adminTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center space-x-4 px-6 py-4 rounded-2xl font-black text-sm transition-all text-left ${
                activeTab === tab.id 
                  ? 'bg-white text-piste-green border border-slate-100 shadow-sm' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-white/50'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between">
              <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">
                {adminTabs.find(t => t.id === activeTab)?.label}
              </h3>
              <button className="flex items-center space-x-2 px-4 py-2 bg-piste-green/10 text-piste-green text-xs font-black rounded-xl hover:bg-piste-green/20">
                <Plus className="w-4 h-4" />
                <span>Nouveau</span>
              </button>
            </div>

            <div className="p-8 space-y-6">
              {activeTab === 'USERS' && (
                <div className="space-y-4">
                  {[
                    { name: 'Lt. Colonel Zongo', role: 'Administrateur', dept: 'Génie', active: true },
                    { name: 'Cpt. Konaté', role: 'Responsable', dept: 'Logistique', active: true },
                    { name: 'Sgt. Bamogo', role: 'Agent Terrain', dept: 'Brigade 1', active: false },
                  ].map((u, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 group transition-all hover:bg-white hover:shadow-xl hover:shadow-slate-200/50">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-piste-green font-black">
                          {u.name.split(' ')[1][0]}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{u.name}</p>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{u.role} — {u.dept}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-12">
                        <div className="hidden md:flex items-center">
                          <div className={`w-2 h-2 rounded-full mr-2 ${u.active ? 'bg-piste-green animate-pulse' : 'bg-slate-300'}`}></div>
                          <span className="text-[10px] font-black uppercase text-slate-400">{u.active ? 'Connecté' : 'Hors-ligne'}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-3 text-slate-400 hover:text-piste-green transition-colors"><Edit2 className="w-4 h-4" /></button>
                          <button className="p-3 text-slate-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                          <ChevronRight className="w-4 h-4 text-slate-200" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab !== 'USERS' && (
                <div className="py-20 text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Configuration en cours de déploiement</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
