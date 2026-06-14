import { Outlet, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, Globe, User } from 'lucide-react';
import { useState } from 'react';

export default function PublicLayout() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'fr' ? 'moo' : 'fr');
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/public" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-piste-green rounded-lg flex items-center justify-center text-white font-bold text-xl">P</div>
                <div className="hidden md:block">
                  <h1 className="text-xl font-bold text-piste-green leading-none">PISTE</h1>
                  <p className="text-[10px] text-piste-yellow font-semibold tracking-tighter uppercase">Faso Mêbo Initiative</p>
                </div>
              </Link>
            </div>
            
            <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
              <Link to="/public" className="hover:text-piste-green">{t('home')}</Link>
              <Link to="/public/chantiers" className="hover:text-piste-green">{t('chantiers')}</Link>
              <Link to="/public/statistiques" className="hover:text-piste-green">Statistiques</Link>
              <Link to="/public/mobilisation" className="hover:text-piste-green">{t('mobilisation')}</Link>
              <Link to="/public/contributions" className="hover:text-piste-green">{t('contributions')}</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <button 
                onClick={toggleLang}
                className="p-2 text-slate-500 hover:bg-slate-100 rounded-full flex items-center space-x-1"
              >
                <Globe className="w-5 h-5" />
                <span className="text-xs font-bold uppercase">{i18n.language}</span>
              </button>
              <Link to="/app/login" className="flex items-center space-x-1 px-4 py-2 bg-piste-green text-white rounded-lg text-sm font-semibold hover:bg-piste-dark transition-colors">
                <User className="w-4 h-4" />
                <span>Gestion</span>
              </Link>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-piste-green rounded flex items-center justify-center text-white font-bold">P</div>
                <h2 className="text-xl font-bold">PISTE</h2>
              </div>
              <p className="text-slate-400 max-w-md">
                Plateforme Intégrée de Suivi des Travaux et des Engagements. Un outil de transparence et de mobilisation pour le développement du Burkina Faso.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-piste-yellow mb-4">Liens Utiles</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link to="/public/chantiers">Tous les chantiers</Link></li>
                <li><Link to="/public/mobilisation">S'engager</Link></li>
                <li><Link to="/public/contributions">Faire un don</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-piste-yellow mb-4">Contact</h3>
              <p className="text-slate-400 text-sm">
                Génie Militaire du Burkina Faso<br />
                Ouagadougou, Burkina Faso
              </p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} Présidence du Faso - Initiative Faso Mêbo. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
