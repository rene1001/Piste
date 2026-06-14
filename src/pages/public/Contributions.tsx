import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Wallet, Sparkles, Heart, CreditCard, Box, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const contributionSchema = z.object({
  fullName: z.string().min(3, "Nom requis"),
  isAnonymous: z.boolean().default(false),
  type: z.enum(['NUMERAIRE', 'NATURE']),
  amount: z.string().optional(),
  itemCategory: z.string().optional(),
  message: z.string().optional(),
});

export default function Contributions() {
  const [step, setStep] = useState(1);
  const [contributionType, setContributionType] = useState<'NUMERAIRE' | 'NATURE' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(contributionSchema)
  });

  const onSubmit = (data: any) => {
    console.log(data);
    setSubmitted(true);
  };

  const selectType = (type: 'NUMERAIRE' | 'NATURE') => {
    setContributionType(type);
    setValue('type', type);
    setStep(2);
  };

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-slate-800 mb-4 tracking-tight">Apporter votre Pierre</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Chaque geste compte. Que ce soit une contribution financière ou matérielle, vous participez directement au désenclavement et au développement de nos régions.
          </p>
        </div>

        <div className="bg-piste-gray rounded-[3rem] p-8 md:p-16 border border-slate-100">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-12"
              >
                {step === 1 && (
                  <div className="space-y-8">
                    <h3 className="text-2xl font-black text-slate-800 text-center">Comment souhaitez-vous aider ?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <button
                        type="button"
                        onClick={() => selectType('NUMERAIRE')}
                        className="p-8 bg-white rounded-3xl border-2 border-transparent hover:border-piste-green transition-all text-left group"
                      >
                        <div className="w-14 h-14 bg-piste-green/10 rounded-2xl flex items-center justify-center text-piste-green mb-6 group-hover:scale-110 transition-transform">
                          <Wallet className="w-8 h-8" />
                        </div>
                        <h4 className="text-xl font-bold text-slate-800 mb-2">Soutien Financier</h4>
                        <p className="text-slate-500 text-sm">Contribution monétaire pour l'achat de consommables et matériaux.</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => selectType('NATURE')}
                        className="p-8 bg-white rounded-3xl border-2 border-transparent hover:border-piste-green transition-all text-left group"
                      >
                        <div className="w-14 h-14 bg-piste-yellow/10 rounded-2xl flex items-center justify-center text-piste-yellow mb-6 group-hover:scale-110 transition-transform">
                          <Box className="w-8 h-8" />
                        </div>
                        <h4 className="text-xl font-bold text-slate-800 mb-2">Don en Nature</h4>
                        <p className="text-slate-500 text-sm">Ciment, granulats, outillage ou prestations de services.</p>
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-8 max-w-md mx-auto">
                    <button type="button" onClick={() => setStep(1)} className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center hover:text-piste-green">
                      <ArrowRight className="w-3 h-3 mr-1 rotate-180" />
                      Modifier le type de don
                    </button>
                    
                    <h3 className="text-2xl font-black text-slate-800">Détails de la contribution</h3>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Identification</label>
                        <input {...register('fullName')} placeholder="Votre nom complet" className="w-full px-6 py-4 bg-white rounded-2xl border border-slate-200 outline-none focus:border-piste-green transition-all" />
                        {errors.fullName && <p className="mt-1 text-xs text-red-500 font-bold">{errors.fullName.message}</p>}
                        <div className="mt-3 flex items-center space-x-2">
                          <input type="checkbox" {...register('isAnonymous')} id="anon" className="rounded text-piste-green" />
                          <label htmlFor="anon" className="text-xs text-slate-500 font-bold uppercase tracking-tight">Souhaiter rester anonyme sur le registre public</label>
                        </div>
                      </div>

                      {contributionType === 'NUMERAIRE' ? (
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Montant (FCFA)</label>
                          <input type="number" {...register('amount')} placeholder="Ex: 50000" className="w-full px-6 py-4 bg-white rounded-2xl border border-slate-200 outline-none focus:border-piste-green transition-all text-2xl font-black text-piste-green" />
                          {errors.amount && <p className="mt-1 text-xs text-red-500 font-bold">{errors.amount.message}</p>}
                        </div>
                      ) : (
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Catégorie de ressource</label>
                          <select {...register('itemCategory')} className="w-full px-6 py-4 bg-white rounded-2xl border border-slate-200 outline-none focus:border-piste-green transition-all">
                            <option value="CIMENT">Ciment / Matériaux</option>
                            <option value="OUTILLAGE">Petit outillage</option>
                            <option value="NOURRITURE">Restauration brigades</option>
                            <option value="SERVICE">Prestation logistique</option>
                          </select>
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Un message pour les brigades ? (facultatif)</label>
                        <textarea {...register('message')} className="w-full px-6 py-4 bg-white rounded-2xl border border-slate-200 outline-none focus:border-piste-green transition-all h-24" placeholder="Encouragez nos héros au travail..."></textarea>
                      </div>
                    </div>

                    <div className="bg-white border-2 border-piste-green/20 p-6 rounded-3xl flex items-start space-x-4">
                      <ShieldCheck className="w-6 h-6 text-piste-green shrink-0" />
                      <div>
                        <p className="text-[10px] font-bold text-piste-green uppercase tracking-widest mb-1">Sécurité & Traçabilité</p>
                        <p className="text-xs text-slate-500 leading-normal">Les fonds sont gérés par le Trésor Public. Un numéro de référence unique vous sera délivré pour le suivi.</p>
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-5 bg-piste-green text-white rounded-2xl font-black text-lg hover:bg-piste-dark transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-piste-green/20 flex items-center justify-center space-x-3"
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>{contributionType === 'NUMERAIRE' ? 'Procéder au paiement' : 'Enregistrer mon don'}</span>
                    </button>
                  </div>
                )}
              </motion.form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-piste-green rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-piste-green/20">
                  <Heart className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-4">Gamba ! Merci !</h3>
                <p className="text-slate-500 mb-8 max-w-md mx-auto">Votre contribution a été enregistrée avec le numéro de référence <span className="font-bold text-slate-800">REF-#{Math.random().toString(36).substring(7).toUpperCase()}</span>. Vous recevrez une confirmation officielle par e-mail.</p>
                <button 
                  onClick={() => { setSubmitted(false); setStep(1); }}
                  className="px-8 py-4 bg-slate-800 text-white rounded-2xl font-bold hover:bg-slate-900 transition-colors"
                >
                  Revenir à l'accueil contributions
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
