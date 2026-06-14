import { useParams, Link } from 'react-router-dom';
import { useProjectStore } from '../../store/useProjectStore';
import { 
  MapPin, 
  Calendar, 
  User, 
  HardHat, 
  BarChart3, 
  ArrowLeft,
  Share2,
  Construction,
  CheckCircle2,
  Clock
} from 'lucide-react';
import MapChantiers from '../../components/shared/MapChantiers';
import BeforeAfterSlider from '../../components/shared/BeforeAfterSlider';
import StatCounter from '../../components/shared/StatCounter';

export default function PublicChantierDetail() {
  const { id } = useParams();
  const { chantiers } = useProjectStore();
  const chantier = chantiers.find(c => c.id === id);

  if (!chantier) return <div className="p-20 text-center">Chantier introuvable</div>;

  return (
    <div className="bg-white min-h-screen">
      {/* Header Detail */}
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/public/chantiers" className="inline-flex items-center text-slate-400 mb-8 hover:text-piste-yellow transition-colors text-sm font-bold">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à la liste
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  chantier.status === 'ACHEVE' ? 'bg-green-500 text-white' :
                  chantier.status === 'EN_COURS' ? 'bg-piste-yellow text-slate-900' :
                  'bg-blue-500 text-white'
                }`}>
                  {chantier.status}
                </span>
                <span className="text-slate-400 font-bold text-xs uppercase tracking-tighter flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  {chantier.location.region}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black mb-4">{chantier.title}</h1>
              <div className="flex items-center space-x-6 text-slate-400 text-sm">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-piste-yellow" />
                  <span>Livraison prévue : Dec 2025</span>
                </div>
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-2 text-piste-yellow" />
                  <span>Responsable : {chantier.manager}</span>
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="p-4 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Progress Card */}
            <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200 border border-slate-100 p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-black text-xl text-slate-800">Avancement Global</h3>
                <span className="text-3xl font-black text-piste-green">{chantier.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden mb-8">
                <div 
                  className="h-full bg-piste-green rounded-full transition-all duration-1000" 
                  style={{ width: `${chantier.progress}%` }}
                ></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-piste-gray rounded-2xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Budget Déployé</p>
                  <p className="font-black text-slate-800">{(chantier.kpis.expended / 1000000).toLocaleString()}M FCFA</p>
                </div>
                <div className="p-4 bg-piste-gray rounded-2xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Effectifs</p>
                  <p className="font-black text-slate-800">{chantier.kpis.workers} Personnes</p>
                </div>
                <div className="p-4 bg-piste-gray rounded-2xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Temps Écoulé</p>
                  <p className="font-black text-slate-800">14 Mois</p>
                </div>
              </div>
            </div>

            {/* Gallery / Comparison */}
            <div>
              <h3 className="text-2xl font-black text-slate-800 mb-6 flex items-center">
                <CheckCircle2 className="w-6 h-6 mr-3 text-piste-green" />
                Impact Visuel
              </h3>
              {chantier.images.before && (chantier.images.after || chantier.images.during?.[0]) && (
                <BeforeAfterSlider 
                  before={chantier.images.before}
                  after={chantier.images.after || chantier.images.during?.[0] || ''}
                />
              )}
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-slate-800 mb-4">À propos du projet</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                {chantier.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="h-64 bg-slate-100 rounded-3xl overflow-hidden border border-slate-200">
              <MapChantiers chantiers={[chantier]} center={[chantier.location.lat, chantier.location.lng]} zoom={14} interactive={false} />
            </div>

            <div className="bg-piste-gray/50 rounded-3xl p-6 border border-slate-100">
              <h4 className="font-black text-slate-800 mb-4 uppercase text-xs tracking-widest">Ressources dévolues</h4>
              <div className="space-y-3">
                {chantier.resources.map(r => (
                  <div key={r.id} className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-50">
                    <div>
                      <p className="font-bold text-sm text-slate-700">{r.label}</p>
                      <p className="text-[10px] text-slate-400 uppercase">{r.unit}</p>
                    </div>
                    <span className="font-black text-piste-green">{r.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl p-8 text-white">
              <h4 className="font-black mb-4">S'engager</h4>
              <p className="text-slate-400 text-sm mb-6">Rejoignez les brigades de volontaires sur ce chantier particulier lors de la prochaine journée citoyenne.</p>
              <Link to="/public/mobilisation" className="block w-full py-4 bg-piste-green text-center rounded-2xl font-bold hover:bg-piste-dark transition-colors">
                S'inscrire comme groupe
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
