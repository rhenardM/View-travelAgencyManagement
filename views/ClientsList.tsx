
import React, { useState } from 'react';
import AddClientForm from '../components/AddClientForm';
import { Search, Filter, MoreHorizontal, Eye, Edit2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import { useClients } from '../src/hooks/useClients';
import StatusBadge from '../components/StatusBadge';
import { Client } from '../types';

interface ClientsListProps {
  onViewClient: (id: string) => void;
}

const ClientsList: React.FC<ClientsListProps> = ({ onViewClient }) => {

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const { clients, loading, error, fetchClients } = useClients();

  useEffect(() => {
    fetchClients();
    // eslint-disable-next-line
  }, []);

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {loading && (
        <div className="text-center text-blue-600 font-semibold">Loading clients...</div>
      )}
      {error && (
        <div className="text-center text-rose-600 font-semibold">{error}</div>
      )}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clients</h1>
          <p className="text-slate-500 text-sm mt-1">Manage and monitor all your registered clients.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm" onClick={() => setShowAddForm(true)}>
          + Add New Client
        </button>
      </div>

      {showAddForm && (
        <AddClientForm 
          onSuccess={() => { setShowAddForm(false); fetchClients(); }}
          onCancel={() => setShowAddForm(false)}
        />
      )}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Filters */}
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or email..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
              <Filter className="w-4 h-4" />
              Status
            </button>
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
              Date Range
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-slate-500 uppercase text-[11px] font-bold tracking-wider border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">First Name</th>
                <th className="px-6 py-4">Last Name</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Address</th>
                <th className="px-6 py-4">Created At</th>
                <th className="px-6 py-4">Profile Picture</th>
                <th className="px-6 py-4">Identity Proofs</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">{client.id}</td>
                  <td className="px-6 py-4">{client.name}</td>
                  <td className="px-6 py-4">{client.firstName || '-'}</td>
                  <td className="px-6 py-4">{client.lastName || '-'}</td>
                  <td className="px-6 py-4">{client.phone || '-'}</td>
                  <td className="px-6 py-4">{client.email}</td>
                  <td className="px-6 py-4">{client.address || '-'}</td>
                  <td className="px-6 py-4">{client.createdAt || client.createdDate || '-'}</td>
                  <td className="px-6 py-4">
                    {client.profilePicturePath ? (
                      <img src={client.profilePicturePath} alt="Profile" className="w-9 h-9 rounded-full object-cover bg-slate-200" />
                    ) : (
                      <span className="text-xs text-slate-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {client.identityProofs && client.identityProofs.length > 0 ? (
                      <ul className="list-disc pl-4">
                        {client.identityProofs.map((proof: any, idx: number) => (
                          <li key={idx}>{typeof proof === 'string' ? proof : JSON.stringify(proof)}</li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-xs text-slate-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => onViewClient(client.id)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-all">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
          <p className="text-xs text-slate-500 font-medium">
            Showing <span className="text-slate-900 font-semibold">{filteredClients.length}</span> of <span className="text-slate-900 font-semibold">{clients.length}</span> clients
          </p>
          <div className="flex items-center gap-2">
            <button className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30" disabled>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 rounded-md bg-blue-600 text-white text-xs font-bold">1</button>
              <button className="w-8 h-8 rounded-md text-slate-600 hover:bg-slate-100 text-xs font-bold transition-colors">2</button>
            </div>
            <button className="p-1 text-slate-400 hover:text-slate-600">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientsList;
