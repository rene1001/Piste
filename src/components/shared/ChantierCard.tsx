import { Chantier } from '../../types';
import { MapPin, Calendar, HardHat } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ChantierCard({ chantier }: { chantier: Chantier; key?: string }) {
  const statusStyles = {
    'PROGRAMME': 'bg-blue-100 text-blue-700 border-blue-200',
    'EN_COURS': 'bg-orange-100 text-orange-700 border-orange-200',
    'ACHEVE': 'bg-green-100 text-green-700 border-green-200',
    'ALERTE': 'bg-red-100 text-red-700 border-red-200',
  };

  return (
    <Link 
      to={`/public/chantiers/${chantier.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={chantier.images.during?.[0] || chantier.images.before || 'https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?q=80&w=1000'} 
          alt={chantier.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex space-x-2">
          <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border border-white/50 backdrop-blur shadow-sm ${statusStyles[chantier.status]}`}>
            {chantier.status}
          </span>
          <span className="bg-black/40 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-full border border-white/20">
            {chantier.type}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/80 transition-all"></div>
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <p className="text-[10px] uppercase font-bold text-piste-yellow tracking-tighter">{chantier.location.region}</p>
          <h3 className="font-bold leading-tight line-clamp-1">{chantier.title}</h3>
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-slate-500 text-xs">
            <Calendar className="w-3.5 h-3.5 mr-1" />
            <span>Livraison Dec 2025</span>
          </div>
          <div className="flex items-center text-piste-green font-black text-sm">
            {chantier.progress}%
          </div>
        </div>
        
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-5">
          <div 
            className={`h-full rounded-full transition-all duration-1000 ${
              chantier.status === 'ACHEVE' ? 'bg-piste-green' :
              chantier.status === 'ALERTE' ? 'bg-piste-red' :
              'bg-piste-yellow'
            }`}
            style={{ width: `${chantier.progress}%` }}
          ></div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest pt-4 border-t border-slate-50">
          <div className="flex items-center">
            <HardHat className="w-3 h-3 mr-1" />
            <span>120 Ouvriers</span>
          </div>
          <div className="flex items-center">
            <MapPin className="w-3 h-3 mr-1" />
            <span>Saaba</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
