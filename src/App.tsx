import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout';
import AppLayout from './components/layout/AppLayout';

// Public Pages
import Home from './pages/public/Home';
import PublicChantiers from './pages/public/PublicChantiers';
import PublicChantierDetail from './pages/public/PublicChantierDetail';
import PublicStats from './pages/public/PublicStats';
import Mobilisation from './pages/public/Mobilisation';
import Contributions from './pages/public/Contributions';

// App Pages
import Login from './pages/app/Login';
import Dashboard from './pages/app/Dashboard';
import ChantiersList from './pages/app/ChantiersList';
import ChantierForm from './pages/app/ChantierForm';
import ChantierDetail from './pages/app/ChantierDetail';
import Ressources from './pages/app/Ressources';
import Allocation from './pages/app/Allocation';
import MobilisationAdmin from './pages/app/MobilisationAdmin';
import Admin from './pages/app/Admin';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Navigate to="/public" replace />} />
        <Route path="public" element={<Home />} />
        <Route path="public/chantiers" element={<PublicChantiers />} />
        <Route path="public/chantiers/:id" element={<PublicChantierDetail />} />
        <Route path="public/statistiques" element={<PublicStats />} />
        <Route path="public/mobilisation" element={<Mobilisation />} />
        <Route path="public/contributions" element={<Contributions />} />
      </Route>

      <Route path="app/login" element={<Login />} />
      
      <Route path="app" element={<AppLayout />}>
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="chantiers" element={<ChantiersList />} />
        <Route path="chantiers/nouveau" element={<ChantierForm />} />
        <Route path="chantiers/:id" element={<ChantierDetail />} />
        <Route path="chantiers/:id/edit" element={<ChantierForm />} />
        <Route path="ressources" element={<Ressources />} />
        <Route path="allocation" element={<Allocation />} />
        <Route path="mobilisation" element={<MobilisationAdmin />} />
        <Route path="admin" element={<Admin />} />
      </Route>

      <Route path="*" element={<Navigate to="/public" replace />} />
    </Routes>
  );
}
