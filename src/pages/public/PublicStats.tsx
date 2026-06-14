import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line } from 'recharts';
import StatCounter from '../../components/shared/StatCounter';
import { mockKPIs } from '../../mocks/kpis';
import { Construction, CheckCircle2, Users, Truck } from 'lucide-react';

export default function PublicStats() {
  const regionData = [
    { name: 'Centre', value: 35 },
    { name: 'Hauts-Bassins', value: 20 },
    { name: 'Boucle du Mouhoun', value: 15 },
    { name: 'Est', value: 12 },
    { name: 'Nord', value: 10 },
    { name: 'Autres', value: 8 },
  ];

  const trendData = [
    { month: 'Jan', km: 20 },
    { month: 'Feb', km: 45 },
    { month: 'Mar', km: 78 },
    { month: 'Apr', km: 110 },
    { month: 'May', km: 156 },
    { month: 'Jun', km: 210 },
  ];

  const COLORS = ['#2D6A4F', '#F4A261', '#E63946', '#1B4332', '#52B788', '#95D5B2'];

  return (
    <div className="py-12 bg-piste-gray/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-black text-slate-800 mb-2">Transparence & Données</h1>
          <p className="text-slate-500">Visualisez l'impact réel de l'initiative Faso Mêbo à travers nos indicateurs de performance clés.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCounter value={mockKPIs.voiesRealisees} label="KM de voies réalisés" unit="km" icon={<Construction />} />
          <StatCounter value={mockKPIs.ouvragesLivres} label="Ouvrages livrés" icon={<CheckCircle2 />} />
          <StatCounter value={mockKPIs.participantsMobilises} label="Groupes engagés" icon={<Users />} />
          <StatCounter value={mockKPIs.materiauxUtilises} label="Matériaux (t)" unit="t" icon={<Truck />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 uppercase tracking-wider">Répartition régionale des travaux</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={regionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {regionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-6 uppercase tracking-wider">Progression du bitumage (Cumul)</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="km" stroke="#2D6A4F" strokeWidth={4} dot={{ r: 6, fill: '#2D6A4F', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
