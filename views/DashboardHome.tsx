
import React from 'react';
import { Users, ShieldCheck, Clock, FileWarning, ArrowUpRight } from 'lucide-react';
import { GrowthChart, DistributionDonut } from '../components/Charts';
import { AdminService } from '../src/services/admin.service';
import { useEffect, useState } from 'react';
import { ActivityService, Activity } from '../src/services/activity.service';
import StatusBadge from '../components/StatusBadge';

const DashboardHome: React.FC = () => {
  const [totalClients, setTotalClients] = useState<number>(0);
  const [clientsGrowth, setClientsGrowth] = useState<{ month: string; total: number }[]>([]);
  const [recentClients, setRecentClients] = useState<any[]>([]);
  const [totalUsers, setTotalUsers] = useState<number>(0);
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState<string | null>(null);

  useEffect(() => {
    setStatsLoading(true);
    Promise.all([
      AdminService.getTotalClients(),
      AdminService.getClientsGrowth(),
      AdminService.getRecentClients(5),
      AdminService.getTotalUsers()
    ])
      .then(([total, growth, recent, users]) => {
        setTotalClients(total);
        setClientsGrowth(growth);
        setRecentClients(recent);
        setTotalUsers(users);
      })
      .catch(() => setStatsError('Could not load dashboard stats'))
      .finally(() => setStatsLoading(false));
  }, []);

  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    ActivityService.list()
      .then(setActivities)
      .catch(() => setError('Could not load activities'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard de gestion des clients</h1>
        <p className="text-slate-500 text-sm mt-1">Bienvenue. Voici un aperçu de votre activité.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div className="p-2 rounded-lg bg-blue-50">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500">Total Clients</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{statsLoading ? '...' : totalClients}</h3>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div className="p-2 rounded-lg bg-green-50">
              <Users className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500">Total Users</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{statsLoading ? '...' : totalUsers}</h3>
          </div>
        </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div className="p-2 rounded-lg bg-green-50">
              <Users className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500">Total </p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">0</h3>
          </div>
        </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div className="p-2 rounded-lg bg-green-50">
              <Users className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500">Total </p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">0</h3>
          </div>
        </div>
        {/* Les autres stats peuvent être ajoutées ici si besoin */}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-900">Clients Growth</h3>
          </div>
          <div className="h-[300px] w-full mt-4">
            {/* Chart dynamique */}
            {statsLoading ? (
              <div className="text-blue-600 text-sm">Loading chart...</div>
            ) : (
              <GrowthChart data={clientsGrowth.map(g => ({ name: g.month, value: g.total }))} />
            )}
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-4">Verification Status</h3>
          <DistributionDonut />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-slate-900">Recent Activity</h3>
            <button className="text-xs font-semibold text-blue-600 hover:text-blue-700">View All</button>
          </div>
          <div className="space-y-4">
            {loading && <div className="text-blue-600 text-sm">Loading activities...</div>}
            {error && <div className="text-rose-600 text-sm">{error}</div>}
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-100">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    activity.type === 'verification' ? 'bg-emerald-100 text-emerald-700' :
                    activity.type === 'upload' ? 'bg-blue-100 text-blue-700' :
                    activity.type === 'note' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {activity.clientName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {activity.clientName} <span className="font-normal text-slate-500">— {activity.description}</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
                  </div>
                </div>
                {activity.status && <StatusBadge status={activity.status} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
