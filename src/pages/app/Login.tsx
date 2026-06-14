import { useState } from 'react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { ShieldCheck, Info, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const [email, setEmail] = useState('zongo@piste.bf');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Artificial delay for realism
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const success = await login(email);
    if (success) {
      navigate('/app/dashboard');
    } else {
      setError('Identifiants invalides pour l\'espace de gestion.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 font-sans relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-piste-green/10 -skew-x-12 transform translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-piste-yellow/5 rounded-full blur-[100px]"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-piste-green rounded-2xl flex items-center justify-center text-white font-black text-3xl mx-auto mb-6 shadow-2xl shadow-piste-green/20">P</div>
          <h1 className="text-3xl font-black text-white tracking-tight">Espace de Gestion</h1>
          <p className="text-slate-500 mt-2">Plateforme Intégrée de Suivi des Travaux</p>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl relative z-10">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 px-1">Identifiant professionnel</label>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nom@piste.bf"
                className="w-full px-6 py-4 bg-slate-800/50 rounded-2xl border border-white/5 border-white/10 outline-none focus:border-piste-green text-white transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 px-1">Mot de passe</label>
              <input 
                type="password"
                defaultValue="password"
                className="w-full px-6 py-4 bg-slate-800/50 rounded-2xl border border-white/5 border-white/10 outline-none focus:border-piste-green text-white transition-all"
                required
              />
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold flex items-center">
                <Info className="w-4 h-4 mr-2 shrink-0" />
                {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-piste-green text-white rounded-2xl font-black text-lg hover:bg-piste-dark transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-piste-green/20 flex items-center justify-center space-x-3"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                <>
                  <span>Accéder à la console</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5">
            <div className="flex items-center space-x-3 text-slate-500 bg-white/5 p-4 rounded-2xl">
              <ShieldCheck className="w-8 h-8 text-piste-yellow shrink-0" />
              <p className="text-[10px] leading-relaxed font-bold uppercase tracking-wide">
                Système d'accès sécurisé réservé aux personnels habilités du Génie Militaire.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center space-x-6">
          <button onClick={() => navigate('/public')} className="text-slate-500 hover:text-white text-xs font-bold transition-colors">Retour au portail public</button>
          <button className="text-slate-500 hover:text-white text-xs font-bold transition-colors">Assistance technique</button>
        </div>
      </motion.div>
    </div>
  );
}
