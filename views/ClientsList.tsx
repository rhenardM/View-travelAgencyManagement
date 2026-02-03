
import React, { useState } from 'react';
import AddClientForm from '../components/AddClientForm';
import { Search, Filter, MoreHorizontal, Eye, Edit2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import { useClients } from '../src/hooks/useClients';
import StatusBadge from '../components/StatusBadge';
import { Client } from '../types';
import { getImageUrl } from '../src/utils/imageHelper';
import { formatDateFr } from '../src/utils/dateHelper';
import EditClientForm from '../components/EditClientForm';

interface ClientsListProps {
  onViewClient: (id: string) => void;
}

const ClientsList: React.FC<ClientsListProps> = ({ onViewClient }) => {

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const { clients, loading, error, pagination, fetchClients } = useClients();

  useEffect(() => {
    fetchClients(currentPage, itemsPerPage);
    // eslint-disable-next-line
  }, [currentPage, itemsPerPage]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (openMenuId) {
        setOpenMenuId(null);
      }
    };

    if (openMenuId) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [openMenuId]);

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditClient = (client: Client) => {
    setEditingClient(client);
    setShowEditForm(true);
    setOpenMenuId(null);
  };

  const handleEditSuccess = () => {
    setShowEditForm(false);
    setEditingClient(null);
    fetchClients(currentPage, itemsPerPage);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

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
          <p className="text-slate-500 text-sm mt-1">Gérez et surveillez tous vos clients enregistrés.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm" onClick={() => setShowAddForm(true)}>
          + Ajouter un nouveau client
        </button>
      </div>

      {showAddForm && (
        <AddClientForm 
          onSuccess={() => { setShowAddForm(false); fetchClients(currentPage, itemsPerPage); }}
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
              placeholder="Rechercher par nom ou email..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
              <Filter className="w-4 h-4" />
              Statut
            </button>
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
              Période
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left table-fixed">
            <thead className="bg-slate-50/50 text-slate-500 uppercase text-[11px] font-bold tracking-wider border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 w-20">Profil</th>
                <th className="px-6 py-4 w-32">Nom</th>
                <th className="px-6 py-4 w-32">Prénom</th>
                <th className="px-6 py-4 w-32">Nom de famille</th>
                <th className="px-6 py-4 w-36">Téléphone</th>
                <th className="px-6 py-4 w-48">Email</th>
                <th className="px-6 py-4 w-56">Adresse</th>
                <th className="px-6 py-4 w-44">Créé le</th>
                <th className="px-6 py-4 text-right w-28">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    {client.profilePicturePath ? (
                      <img 
                        src={getImageUrl(client.profilePicturePath) || ''} 
                        alt="Profile" 
                        className="w-10 h-10 rounded-full object-cover bg-slate-200 border-2 border-slate-100" 
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                        {client.name?.charAt(0)?.toUpperCase() || '?'}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-slate-900 truncate block" title={client.name}>{client.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-700 truncate block" title={client.firstName || '-'}>{client.firstName || '-'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-700 truncate block" title={client.lastName || '-'}>{client.lastName || '-'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-700 font-mono" title={client.phone || '-'}>{client.phone || '-'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-700 truncate block" title={client.email}>{client.email}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600 truncate block" title={client.adresse || '-'}>{client.adresse || client.address || '-'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-slate-600 whitespace-nowrap">{formatDateFr(client.createdAt || client.createdDate)}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 relative">
                      <button 
                        onClick={() => onViewClient(client.id)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <div className="relative">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(openMenuId === client.id ? null : client.id);
                          }}
                          className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-all"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                        {openMenuId === client.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 z-10">
                            <button
                              onClick={() => handleEditClient(client)}
                              className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 rounded-t-lg"
                            >
                              <Edit2 className="w-4 h-4" />
                              Modifier
                            </button>
                            <button
                              onClick={() => onViewClient(client.id)}
                              className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 rounded-b-lg"
                            >
                              <Eye className="w-4 h-4" />
                              Voir les détails
                            </button>
                          </div>
                        )}
                      </div>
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
            Affichage de <span className="text-slate-900 font-semibold">{clients.length}</span> sur <span className="text-slate-900 font-semibold">{pagination.total}</span> clients
          </p>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handlePageChange(currentPage - 1)}
              className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed" 
              disabled={currentPage <= 1}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                <button 
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-8 h-8 rounded-md text-xs font-bold transition-colors ${
                    page === currentPage 
                      ? 'bg-blue-600 text-white' 
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button 
              onClick={() => handlePageChange(currentPage + 1)}
              className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed"
              disabled={currentPage >= pagination.totalPages}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {showEditForm && editingClient && (
        <EditClientForm 
          client={editingClient}
          onSuccess={handleEditSuccess}
          onCancel={() => setShowEditForm(false)}
        />
      )}
    </div>
  );
};

export default ClientsList;
