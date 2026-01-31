
import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, XCircle, MessageSquare, Maximize2, FileText, Calendar, HardDrive } from 'lucide-react';
import { Client } from '../types';
import { ClientService } from '../src/services/client.service';
import StatusBadge from '../components/StatusBadge';


interface ClientDetailProps {
  clientId: string;
  onBack: () => void;
}

const ClientDetail: React.FC<ClientDetailProps> = ({ clientId, onBack }) => {
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    setLoading(true);
    setError(null);
    ClientService.get(clientId)
      .then(setClient)
      .catch(e => setError(e?.response?.data?.error || 'Erreur lors du chargement du client'))
      .finally(() => setLoading(false));
  }, [clientId]);

  if (loading) {
    return <div className="text-center text-blue-600 font-semibold">Loading client details...</div>;
  }
  if (error) {
    return <div className="text-center text-rose-600 font-semibold">{error}</div>;
  }
  if (!client) {
    return <div className="text-center text-slate-500">Client not found.</div>;
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Clients
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Panel: Information */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 text-center">
            <div className="relative inline-block">
              {client.profilePicturePath ? (
                <img src={client.profilePicturePath} alt="Profile" className="w-24 h-24 rounded-full mx-auto border-4 border-slate-50 shadow-sm object-cover" />
              ) : (
                <img src={client.avatar} alt="" className="w-24 h-24 rounded-full mx-auto border-4 border-slate-50 shadow-sm object-cover" />
              )}
              <div className="absolute bottom-0 right-0">
                <StatusBadge status={client.status} />
              </div>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-4">{client.name}</h2>
            <p className="text-sm font-mono text-slate-500 mt-1">{client.referenceNumber}</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-left">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">First Name</label>
                <p className="text-xs text-slate-700 font-medium">{client.firstName || '-'}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Last Name</label>
                <p className="text-xs text-slate-700 font-medium">{client.lastName || '-'}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone</label>
                <p className="text-xs text-slate-700 font-medium">{client.phone || '-'}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email</label>
                <p className="text-xs text-slate-700 font-medium">{client.email}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Address</label>
                <p className="text-xs text-slate-700 font-medium">{client.address || '-'}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Created At</label>
                <p className="text-xs text-slate-700 font-medium">{client.createdAt || client.createdDate || '-'}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Identity Proofs</label>
                {client.identityProofs && client.identityProofs.length > 0 ? (
                  <ul className="list-disc pl-4">
                    {client.identityProofs.map((proof: any, idx: number) => (
                      <li key={idx}>{typeof proof === 'string' ? proof : JSON.stringify(proof)}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-xs text-slate-400">-</span>
                )}
              </div>
            </div>
            
            <div className="mt-8 space-y-4 text-left">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">First Name</label>
                <p className="text-sm text-slate-700 font-medium">{client.firstName}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                <p className="text-sm text-slate-700 font-medium">{client.email}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone Number</label>
                <p className="text-sm text-slate-700 font-medium">{client.phone}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Physical Address</label>
                <p className="text-sm text-slate-700 font-medium leading-relaxed">{client.address}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                <span className="text-xs text-slate-500">Member since</span>
                <span className="text-xs font-semibold text-slate-700">{client.createdDate}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-600" />
              Internal Notes
            </h3>
            <textarea 
              className="w-full text-sm p-3 bg-slate-50 border border-slate-200 rounded-lg h-32 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
              placeholder="Add a private note about this client..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <button className="w-full mt-3 bg-slate-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
              Save Note
            </button>
          </div>
        </div>

        {/* Right Panel: Identity Verification */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-900">Identity Document Inspection</h3>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-md border border-emerald-100 transition-colors">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Approve
                </button>
                <button className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-md border border-rose-100 transition-colors">
                  <XCircle className="w-3.5 h-3.5" />
                  Reject
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="relative aspect-video rounded-xl bg-slate-900 overflow-hidden group shadow-inner">
                <img src={client.documentUrl} alt="Identity Document" className="w-full h-full object-contain opacity-90" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/30 transition-all">
                    <Maximize2 className="w-6 h-6" />
                  </button>
                </div>
                <div className="absolute bottom-4 right-4 text-[10px] text-white/40 font-mono tracking-widest bg-black/30 px-2 py-1 rounded">
                  AUTHENTICATED_PREVIEW_ONLY
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-50">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Document Type</p>
                    <p className="text-sm font-semibold text-slate-900">{client.documentType}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50">
                    <Calendar className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Upload Date</p>
                    <p className="text-sm font-semibold text-slate-900">{client.uploadDate}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-50">
                    <HardDrive className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">File Size</p>
                    <p className="text-sm font-semibold text-slate-900">{client.documentSize}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Log Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-6">Verification History</h3>
            <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-slate-100">
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-white bg-blue-600 shadow-sm"></div>
                <p className="text-sm font-semibold text-slate-900">Document analysis requested</p>
                <p className="text-xs text-slate-500 mt-0.5">{client.uploadDate} • System Automated</p>
              </div>
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-white bg-slate-200 shadow-sm"></div>
                <p className="text-sm font-semibold text-slate-900">Profile created in system</p>
                <p className="text-xs text-slate-500 mt-0.5">{client.createdDate} • Registration Portal</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ClientDetail;
