
import React from 'react';
import { Users, ShieldCheck, Clock, FileWarning, ArrowUpRight } from 'lucide-react';
import { GrowthChart, DistributionDonut } from '../components/Charts';
import { mockActivities } from '../mockData';
import StatusBadge from '../components/StatusBadge';

const DashboardHome: React.FC = () => {
  const stats = [
    { label: 'Total Clients', value: '1,284', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', change: '+12.5%' },
    { label: 'Verified Clients', value: '842', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50', change: '+8.2%' },
    { label: 'Pending Verifications', value: '154', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', change: '-3.1%' },
    { label: 'Rejected Documents', value: '28', icon: FileWarning, color: 'text-rose-600', bg: 'bg-rose-50', change: '+1.4%' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500 text-sm mt-1">Welcome back. Here is what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className={`text-xs font-semibold ${stat.change.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'} flex items-center`}>
                {stat.change}
                <ArrowUpRight className="w-3 h-3 ml-0.5" />
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-900">Clients Growth</h3>
            <select className="text-xs font-medium text-slate-500 bg-slate-50 border-none rounded-md px-2 py-1 outline-none">
              <option>Last 7 months</option>
              <option>Last year</option>
            </select>
          </div>
          <GrowthChart />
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
            {mockActivities.map((activity) => (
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
