import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Users, Calendar, MapPin, CheckCircle, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const mobilisationSchema = z.object({
  groupName: z.string().min(3, "Le nom doit avoir au moins 3 caractères"),
  groupType: z.string(),
  membersCount: z.number().min(1, "Au moins 1 personne"),
  region: z.string(),
  chantierId: z.string().optional(),
  contactEmail: z.string().email("Email invalide"),
});

export default function Mobilisation() {
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(mobilisationSchema),
    defaultValues: {
      membersCount: 10
    }
  });

  const onSubmit = (data: any) => {
    console.log(data);
    setSubmitted(true);
  };

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-slate-800 mb-4 tracking-tight">Mobilisation Citoyenne</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            L'excellence des infrastructures au Burkina Faso est une œuvre collective. Prêtez main-forte au Génie Militaire lors de nos journées de travaux communautaires.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <div className="flex space-x-6">
              <div className="flex-shrink-0 w-12 h-12 bg-piste-green/10 rounded-2xl flex items-center justify-center text-piste-green">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Engagez votre groupe</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Inscrivez votre association, école ou entreprise pour participer à une phase spécifique d'un chantier (pavage, plantation, embellissement).</p>
              </div>
            </div>

            <div className="flex space-x-6">
              <div className="flex-shrink-0 w-12 h-12 bg-piste-yellow/10 rounded-2xl flex items-center justify-center text-piste-yellow">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Calendrier flexible</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Choisissez une date parmi les créneaux disponibles dans votre région.</p>
              </div>
            </div>

            <div className="flex space-x-6">
              <div className="flex-shrink-0 w-12 h-12 bg-piste-red/10 rounded-2xl flex items-center justify-center text-piste-red">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Reconnaissance de l'État</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Chaque groupe reçoit une attestation numérique de participation certifiée par la Présidence du Faso.</p>
              </div>
            </div>

            <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white">
              <Smartphone className="w-8 h-8 text-piste-yellow mb-4" />
              <h4 className="text-xl font-bold mb-2">Attestation Numérique</h4>
              <p className="text-slate-400 text-sm mb-6">Après validation de votre participation par l'agent de terrain, téléchargez votre certificat directement ici.</p>
              <button disabled className="w-full py-4 bg-slate-800 text-slate-500 rounded-2xl font-bold cursor-not-allowed">Prochainement disponible</button>
            </div>
          </div>

          <div className="bg-piste-gray rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-piste-green rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-piste-green/20">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-800 mb-4">Demande enregistrée !</h3>
                  <p className="text-slate-500 mb-8">Un responsable du Génie Militaire vous contactera sous 48h pour confirmer les modalités logistiques (transport, équipement, sécurité).</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="px-8 py-4 bg-piste-green text-white rounded-2xl font-bold hover:bg-piste-dark transition-colors"
                  >
                    Nouvelle inscription
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit(onSubmit)} 
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-black text-slate-800 mb-8">Formulaire d'engagement</h3>
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Nom du groupe ou structure</label>
                    <input 
                      {...register('groupName')}
                      placeholder="Ex: Association des Jeunes de Saaba"
                      className="w-full px-6 py-4 bg-white rounded-2xl border border-slate-200 outline-none focus:border-piste-green focus:shadow-lg focus:shadow-piste-green/5 transition-all"
                    />
                    {errors.groupName && <p className="mt-1 text-xs text-red-500 font-bold">{errors.groupName.message}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Type</label>
                      <select 
                        {...register('groupType')}
                        className="w-full px-6 py-4 bg-white rounded-2xl border border-slate-200 outline-none focus:border-piste-green transition-all appearance-none"
                      >
                        <option value="ASSOCIATION">Association</option>
                        <option value="ECOLE">Établissement</option>
                        <option value="ADMINISTRATION">Administration</option>
                        <option value="PRIVE">Secteur Privé</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Effectif prévu</label>
                      <input 
                        type="number"
                        {...register('membersCount', { valueAsNumber: true })}
                        className="w-full px-6 py-4 bg-white rounded-2xl border border-slate-200 outline-none focus:border-piste-green transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Région de résidence</label>
                    <select 
                      {...register('region')}
                      className="w-full px-6 py-4 bg-white rounded-2xl border border-slate-200 outline-none focus:border-piste-green transition-all"
                    >
                      <option value="CENTRE">Centre (Ouagadougou)</option>
                      <option value="HAUTS_BASSINS">Hauts-Bassins (Bobo)</option>
                      <option value="BOUCLE_MOUHOUN">Boucle du Mouhoun</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Email de contact</label>
                    <input 
                      {...register('contactEmail')}
                      type="email"
                      placeholder="votre@email.bf"
                      className="w-full px-6 py-4 bg-white rounded-2xl border border-slate-200 outline-none focus:border-piste-green transition-all"
                    />
                    {errors.contactEmail && <p className="mt-1 text-xs text-red-500 font-bold">{errors.contactEmail.message}</p>}
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-5 bg-piste-green text-white rounded-2xl font-black text-lg hover:bg-piste-dark transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-piste-green/20"
                  >
                    Soumettre la candidature
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
