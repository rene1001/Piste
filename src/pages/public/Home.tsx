import { useTranslation } from 'react-i18next';
import MapChantiers from '../../components/shared/MapChantiers';
import StatCounter from '../../components/shared/StatCounter';
import BeforeAfterSlider from '../../components/shared/BeforeAfterSlider';
import ChantierCard from '../../components/shared/ChantierCard';
import { useProjectStore } from '../../store/useProjectStore';
import { mockKPIs } from '../../mocks/kpis';
import { 
  ArrowRight, 
  MapPin, 
  Construction, 
  Users, 
  Truck,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Home() {
  const { t } = useTranslation();
  const { chantiers } = useProjectStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section with Map */}
      <section className="relative h-[85vh] bg-slate-100">
        <div className="absolute inset-0 z-0">
          <MapChantiers chantiers={chantiers} />
        </div>
        
        {/* Hero Overlay Overlay */}
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="max-w-md bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white pointer-events-auto"
            >
              <div className="flex items-center space-x-2 mb-4">
                <span className="w-8 h-1 bg-piste-green rounded-full"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-piste-green">Initiative Faso Mêbo</span>
              </div>
              <h1 className="text-4xl font-black text-slate-800 leading-tight mb-4">
                Bâtir ensemble le <span className="text-piste-green">Burkina Faso</span> de demain
              </h1>
              <p className="text-slate-600 mb-8 text-sm leading-relaxed">
                Suivez en temps réel l'avancement des grands chantiers d'infrastructures pilotés par le Génie Militaire. Transparence, engagement et progrès.
              </p>
              <div className="flex flex-col space-y-3">
                <Link to="/public/chantiers" className="flex items-center justify-between px-6 py-4 bg-piste-green text-white rounded-2xl font-bold hover:bg-piste-dark transition-all transform hover:scale-105">
                  <span>Explorer les chantiers</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/public/mobilisation" className="flex items-center justify-center px-6 py-4 bg-white text-piste-green border-2 border-piste-green rounded-2xl font-bold hover:bg-piste-green hover:text-white transition-all">
                  S'engager comme volontaire
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* KPI Section */}
      <section className="py-12 -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCounter 
              value={mockKPIs.voiesRealisees} 
              label="KM de voies réalisés" 
              unit="km" 
              icon={<Construction />} 
            />
            <StatCounter 
              value={mockKPIs.ouvragesLivres} 
              label="Ouvrages d'art livrés" 
              icon={<CheckCircle2 />} 
            />
            <StatCounter 
              value={mockKPIs.participantsMobilises} 
              label="Volontaires engagés" 
              icon={<Users />} 
            />
            <StatCounter 
              value={mockKPIs.materiauxUtilises} 
              label="Matériaux déployés" 
              unit="t" 
              icon={<Truck />} 
            />
          </div>
        </div>
      </section>

      {/* Avant/Après Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-piste-gray rounded-full text-slate-500 mb-4">
            <CheckCircle2 className="w-4 h-4 text-piste-green" />
            <span className="text-[10px] font-black uppercase tracking-widest">Impact concret</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">Réalisations phares</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Comparez l'état initial des sites avec le travail colossal abattu par nos brigades de génie civil.</p>
        </div>

        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-slate-50 p-6 md:p-12 rounded-[2.5rem] border border-slate-100 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-3/5">
              <BeforeAfterSlider 
                before="https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?q=80&w=1000"
                after="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1000"
              />
            </div>
            <div className="w-full md:w-2/5 space-y-6">
              <h3 className="text-2xl font-black text-piste-green leading-tight">Désenclavement de la zone péri-urbaine Est</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Ce projet a permis de relier plus de 15 quartiers périphériques au réseau bitumé national, réduisant de 70% les temps de trajet par saison des pluies.
              </p>
              <ul className="space-y-3">
                {[
                  '12.5 km de bitume réalisés',
                  '2 ponts mixtes béton-acier',
                  '450 emplois locaux créés',
                  'Finition exemplaire en 10 mois'
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 text-sm font-bold text-slate-700">
                    <div className="w-5 h-5 bg-piste-green/10 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-piste-green" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/public/chantiers/1" className="inline-flex items-center space-x-2 text-piste-green font-bold text-sm border-b-2 border-piste-green pb-1 hover:border-piste-dark hover:text-piste-dark transition-all">
                <span>Voir le détail du projet</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Chantiers */}
      <section className="py-24 bg-piste-gray/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-black text-slate-800 mb-2">Chantiers en cours</h2>
              <p className="text-slate-500 text-sm">Découvrez l'activité de nos équipes sur toute l'étendue du territoire.</p>
            </div>
            <Link to="/public/chantiers" className="text-sm font-bold text-slate-500 hover:text-piste-green flex items-center transition-colors">
              Tous les projets <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {chantiers.slice(0, 3).map((chantier) => (
              <motion.div key={chantier.id} variants={itemVariants}>
                <ChantierCard chantier={chantier} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-piste-green rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center text-white">
            <div className="absolute top-0 right-0 w-64 h-64 bg-piste-dark rounded-full -mr-32 -mt-32 opacity-50 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-piste-yellow rounded-full -ml-24 -mb-24 opacity-30 blur-3xl"></div>
            
            <h2 className="text-3xl md:text-5xl font-black mb-6 relative z-10">Votre engagement fait la différence</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-10 text-lg relative z-10">
              Chaque don, chaque heure de volontariat rapproche le Burkina Faso de l'excellence infrastructurelle. Rejoignez l'initiative Faso Mêbo dès aujourd'hui.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 relative z-10">
              <Link to="/public/mobilisation" className="px-10 py-5 bg-white text-piste-green rounded-2xl font-black text-lg hover:bg-piste-gray transition-all shadow-xl shadow-piste-dark/20">
                Devenir volontaire
              </Link>
              <Link to="/public/contributions" className="px-10 py-5 bg-piste-dark text-white rounded-2xl font-black text-lg hover:bg-black/20 transition-all border border-white/10">
                Contribuer au fonds
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
