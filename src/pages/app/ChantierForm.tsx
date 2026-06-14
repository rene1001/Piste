import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  MapPin, 
  Plus, 
  Trash2, 
  Calendar, 
  HardHat,
  ArrowRight,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import MapChantiers from '../../components/shared/MapChantiers';
import { useProjectStore } from '../../store/useProjectStore';
import { useNavigate } from 'react-router-dom';

const chantierSchema = z.object({
  title: z.string().min(5, "Titre trop court"),
  type: z.enum(['ROUTE', 'PONT', 'PAVAGE', 'AUTRE']),
  region: z.string(),
  manager: z.string().min(3, "Nom du responsable requis"),
  description: z.string().min(10, "Description requise"),
  startDate: z.string().min(1, "Date de début requise"),
  endDate: z.string().min(1, "Echéance requise"),
  resources: z.array(z.object({
    label: z.string().min(1, "Libellé requis"),
    quantity: z.number().min(0, "Quantité invalide"),
    unit: z.string().min(1, "Unité requise")
  }))
});

export default function ChantierForm() {
  const [step, setStep] = useState(1);
  const { addChantier } = useProjectStore();
  const navigate = useNavigate();

  const { register, control, handleSubmit, formState: { errors }, watch, trigger } = useForm({
    resolver: zodResolver(chantierSchema),
    defaultValues: {
      type: 'ROUTE' as const,
      region: 'CENTRE',
      startDate: '2025-06-21',
      endDate: '2026-06-21',
      resources: [{ label: 'Ciment', quantity: 0, unit: 'Sacs' }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "resources"
  });

  const handleNext = async () => {
    let fieldsToValidate: any[] = [];
    if (step === 1) {
      fieldsToValidate = ['title', 'manager', 'type', 'region', 'description'];
    } else if (step === 3) {
      fieldsToValidate = ['resources'];
    } else if (step === 4) {
      fieldsToValidate = ['startDate', 'endDate'];
    }

    if (fieldsToValidate.length > 0) {
      const isValid = await trigger(fieldsToValidate as any);
      if (!isValid) return;
    }
    
    setStep(step + 1);
  };

  const onSubmit = (data: any) => {
    const newChantier = {
      id: Math.random().toString(36).substring(7),
      ...data,
      status: 'PROGRAMME',
      progress: 0,
      location: { lat: 12.37, lng: -1.53, region: data.region },
      images: {},
      kpis: { budget: 0, expended: 0, workers: 0 }
    };
    addChantier(newChantier as any);
    navigate('/app/chantiers');
  };

  const steps = [
    { number: 1, label: 'Général', icon: Info },
    { number: 2, label: 'Localisation', icon: MapPin },
    { number: 3, label: 'Ressources', icon: HardHat },
    { number: 4, label: 'Planning', icon: Calendar },
  ];

  return (
    <div className="max-w-4xl mx-auto py-8">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-12 px-4">
        {steps.map((s, idx) => (
          <div key={s.number} className="flex items-center flex-grow last:flex-grow-0">
            <div className={`flex flex-col items-center relative z-10 transition-all ${step >= s.number ? 'text-piste-green' : 'text-slate-300'}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-all ${
                step >= s.number ? 'bg-piste-green border-piste-green text-white' : 'bg-white border-slate-200'
              }`}>
                <s.icon className="w-5 h-5" />
              </div>
              <span className="absolute -bottom-6 text-[10px] font-black uppercase tracking-widest w-24 text-center">{s.label}</span>
            </div>
            {idx < steps.length - 1 && (
              <div className={`h-1 flex-grow mx-4 rounded-full transition-all ${step > s.number ? 'bg-piste-green' : 'bg-slate-100'}`}></div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-10 mt-16">
        <form onSubmit={handleSubmit(onSubmit)}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Libellé du chantier</label>
                    <input {...register('title')} placeholder="Désignation officielle du projet" className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-transparent focus:border-piste-green focus:bg-white outline-none transition-all" />
                    {errors.title && <p className="mt-1 text-xs text-red-500 font-bold">{errors.title.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Responsable opérationnel</label>
                    <input {...register('manager')} placeholder="Grade et Nom du responsable" className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-transparent focus:border-piste-green focus:bg-white outline-none transition-all" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Type d'ouvrage</label>
                    <select {...register('type')} className="w-full px-6 py-4 bg-slate-50 rounded-2xl outline-none focus:border-piste-green focus:bg-white border border-transparent transition-all">
                      <option value="ROUTE">Route / Bitumage</option>
                      <option value="PONT">Pont / Ouvrage d'art</option>
                      <option value="PAVAGE">Pavage / Aménagement urbain</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Région</label>
                    <select {...register('region')} className="w-full px-6 py-4 bg-slate-50 rounded-2xl outline-none focus:border-piste-green focus:bg-white border border-transparent transition-all">
                      <option value="CENTRE">Centre (Ouagadougou)</option>
                      <option value="HAUTS_BASSINS">Hauts-Bassins (Bobo)</option>
                      <option value="EST">Est (Fada)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Description & Objectifs</label>
                  <textarea {...register('description')} className="w-full px-6 py-4 bg-slate-50 rounded-2xl outline-none focus:border-piste-green focus:bg-white border border-transparent transition-all h-32"></textarea>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-800">Sélection de l'emprise sur carte</h3>
                  <div className="px-3 py-1 bg-piste-green/10 text-piste-green text-[10px] font-black rounded-full uppercase">Interface de traçage active</div>
                </div>
                <div className="h-96 rounded-3xl overflow-hidden border border-slate-100 relative group">
                  <MapChantiers chantiers={[]} interactive={true} />
                  <div className="absolute top-4 right-4 z-40 bg-white/90 backdrop-blur p-2 rounded-xl shadow-xl flex flex-col space-y-2 border border-slate-100">
                    <button type="button" className="p-2 hover:bg-slate-100 rounded-lg text-slate-600"><MapPin className="w-5 h-5" /></button>
                    <button type="button" className="p-2 hover:bg-slate-100 rounded-lg text-slate-600"><Plus className="w-5 h-5" /></button>
                  </div>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl flex items-center space-x-4 border border-slate-100">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-piste-green font-black">KM</div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Linéaire estimé</p>
                    <p className="text-xl font-black text-slate-800">12.5 km <span className="text-xs text-slate-400">(Tracé automatique)</span></p>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-800">Besoin en ressources</h3>
                  <button type="button" onClick={() => append({ label: '', quantity: 0, unit: 'Sacs' })} className="flex items-center space-x-2 text-piste-green font-bold text-sm bg-piste-green/5 px-4 py-2 rounded-xl hover:bg-piste-green/10 transition-all">
                    <Plus className="w-4 h-4" />
                    <span>Ajouter une ligne</span>
                  </button>
                </div>
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {fields.map((field, index) => (
                    <div key={field.id} className="grid grid-cols-12 gap-4 items-end bg-slate-50 p-4 rounded-2xl border border-slate-100 animate-in slide-in-from-right-4">
                      <div className="col-span-5">
                        <label className="text-[10px] font-bold text-slate-400 mb-1 block uppercase">Libellé</label>
                        <input {...register(`resources.${index}.label` as const)} className="w-full px-4 py-3 rounded-xl bg-white border-none outline-none focus:ring-2 focus:ring-piste-green transition-all text-sm" placeholder="Ex: Ciment" />
                      </div>
                      <div className="col-span-3">
                        <label className="text-[10px] font-bold text-slate-400 mb-1 block uppercase">Quantité</label>
                        <input type="number" {...register(`resources.${index}.quantity` as const, { valueAsNumber: true })} className="w-full px-4 py-3 rounded-xl bg-white border-none outline-none focus:ring-2 focus:ring-piste-green transition-all text-sm" />
                      </div>
                      <div className="col-span-3">
                        <label className="text-[10px] font-bold text-slate-400 mb-1 block uppercase">Unité</label>
                        <input {...register(`resources.${index}.unit` as const)} className="w-full px-4 py-3 rounded-xl bg-white border-none outline-none focus:ring-2 focus:ring-piste-green transition-all text-sm" />
                      </div>
                      <div className="col-span-1 text-center">
                        <button type="button" onClick={() => remove(index)} className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Date de démarrage</label>
                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center space-x-4">
                        <Calendar className="w-8 h-8 text-piste-green" />
                        <input type="date" {...register('startDate')} className="bg-transparent font-black text-xl text-slate-800 outline-none w-full" />
                      </div>
                      {errors.startDate && <p className="mt-1 text-xs text-red-500 font-bold">{errors.startDate.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Echéance prévisionnelle</label>
                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center space-x-4">
                        <Clock className="w-8 h-8 text-piste-yellow" />
                        <input type="date" {...register('endDate')} className="bg-transparent font-black text-xl text-slate-800 outline-none w-full" />
                      </div>
                      {errors.endDate && <p className="mt-1 text-xs text-red-500 font-bold">{errors.endDate.message}</p>}
                    </div>
                </div>
                <div className="p-8 bg-piste-green/5 rounded-[2.5rem] border border-piste-green/10">
                  <div className="flex items-center space-x-4 mb-4">
                    <Check className="w-6 h-6 text-piste-green" />
                    <h3 className="font-black text-slate-800">Résumé de l'engagement</h3>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Ce chantier sera programmé pour une durée de 12 mois. Les ressources seront affectées prioritairement selon le calendrier d'approvisionnement des brigades locales.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-12 pt-8 border-t border-slate-50 flex items-center justify-between">
            {step > 1 ? (
              <button 
                type="button" 
                onClick={() => setStep(step - 1)}
                className="flex items-center space-x-2 px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Précédent</span>
              </button>
            ) : <div />}

            {step < 4 ? (
              <button 
                type="button" 
                onClick={handleNext}
                className="flex items-center space-x-2 px-8 py-4 bg-piste-green text-white rounded-2xl font-bold hover:bg-piste-dark transition-all transform hover:scale-[1.02] shadow-xl shadow-piste-green/20"
              >
                <span>Continuer</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button 
                type="submit"
                className="flex items-center justify-center space-x-3 px-10 py-5 bg-piste-green text-white rounded-2xl font-black text-lg hover:bg-piste-dark transition-all transform hover:scale-[1.05] shadow-2xl shadow-piste-green/30"
              >
                <span>Valider le Chantier</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

function Clock(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
