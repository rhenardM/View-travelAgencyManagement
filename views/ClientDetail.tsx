import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, XCircle, MessageSquare, Maximize2, FileText, Calendar, HardDrive, Edit2, Download } from 'lucide-react';
import { Client } from '../types';
import { ClientService } from '../src/services/client.service';
import StatusBadge from '../components/StatusBadge';
import { getImageUrl } from '../src/utils/imageHelper';
import { formatDateFr } from '../src/utils/dateHelper';
import { downloadIdentityDocument } from '../src/utils/downloadHelper';
import ImageViewer from '../components/ImageViewer';
import EditClientForm from '../components/EditClientForm';


interface ClientDetailProps {
  clientId: string;
  onBack: () => void;
}

const ClientDetail: React.FC<ClientDetailProps> = ({ clientId, onBack }) => {
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const [viewingImage, setViewingImage] = useState<string | null>(null);
  const [showEditForm, setShowEditForm] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    ClientService.get(clientId)
      .then(data => {
        setClient(data);
      })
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

  // Récupérer le premier document d'identité s'il existe
  const identityDocument = client.identityProofs && client.identityProofs.length > 0 
    ? client.identityProofs[0] 
    : null;

  const handleOpenImage = (imageUrl: string | null) => {
    if (imageUrl) {
      setViewingImage(imageUrl);
      setImageViewerOpen(true);
    }
  };

  const handleEditSuccess = () => {
    setShowEditForm(false);
    // Recharger les données du client
    ClientService.get(clientId)
      .then(setClient)
      .catch(e => setError(e?.response?.data?.error || 'Erreur lors du chargement du client'));
  };

  const handleDeleteClient = async () => {
    if (!client) return;
    
    if (!confirm(`Êtes-vous sûr de vouloir supprimer le client "${client.name}" ?

Cette action est irréversible.`)) {
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      await ClientService.remove(client.id);
      alert('Client supprimé avec succès');
      onBack();
    } catch (error: any) {
      console.error('Delete error:', error);
      setError(error?.response?.data?.error || 'Erreur lors de la suppression');
      alert(`Erreur de suppression:\n\n${error?.response?.data?.error || 'Erreur inconnue'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadDocument = async () => {
    if (!identityDocument || !client) return;
    
    setIsDownloading(true);
    setError(null);
    try {
      console.log('Downloading document:', {
        clientId: client.id,
        proofId: identityDocument.id,
        identityType: identityDocument.identityType
      });
      
      await downloadIdentityDocument(
        client.id,
        identityDocument.id,
        `${client.name}_${identityDocument.identityType}.pdf`
      );
      // Recharger le client pour mettre à jour le compteur
      const updatedClient = await ClientService.get(clientId);
      setClient(updatedClient);
    } catch (error: any) {
      console.error('Download error:', error);
      setError(error.message || 'Erreur lors du téléchargement');
      alert(`Erreur de téléchargement:\n\n${error.message}\n\nVérifiez que le document existe sur le serveur.`);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors text-sm font-medium group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Retour aux clients
        </button>
        <button 
          onClick={() => setShowEditForm(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
        >
          <Edit2 className="w-4 h-4" />
          Modifier le client
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Panel: Information */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 text-center">
            <div className="relative inline-block">
              {client.profilePicturePath ? (
                <img src={getImageUrl(client.profilePicturePath) || client.avatar} alt="Profile" className="w-24 h-24 rounded-full mx-auto border-4 border-slate-50 shadow-sm object-cover" />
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
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Prénom</label>
                <p className="text-xs text-slate-700 font-medium">{client.firstName || '-'}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nom</label>
                <p className="text-xs text-slate-700 font-medium">{client.lastName || '-'}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Téléphone</label>
                <p className="text-xs text-slate-700 font-medium">{client.phone || '-'}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email</label>
                <p className="text-xs text-slate-700 font-medium">{client.email}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Adresse</label>
                <p className="text-xs text-slate-700 font-medium">{client.adresse || client.address || '-'}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Créé le</label>
                <p className="text-xs text-slate-700 font-medium">{formatDateFr(client.createdAt || client.createdDate)}</p>
              </div>
            </div>
            
            <div className="mt-8 space-y-4 text-left">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Prénom</label>
                <p className="text-sm text-slate-700 font-medium">{client.firstName}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Adresse email</label>
                <p className="text-sm text-slate-700 font-medium">{client.email}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Numéro de téléphone</label>
                <p className="text-sm text-slate-700 font-medium">{client.phone}</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Adresse physique</label>
                <p className="text-sm text-slate-700 font-medium leading-relaxed">{client.adresse || client.address}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                <span className="text-xs text-slate-500">Membre depuis</span>
                <span className="text-xs font-semibold text-slate-700">{formatDateFr(client.createdAt || client.createdDate)}</span>
              </div>
            </div>
          </div>

         {/* <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-600" />
              Notes internes
            </h3>
            <textarea 
              className="w-full text-sm p-3 bg-slate-50 border border-slate-200 rounded-lg h-32 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
              placeholder="Ajouter une note privée sur ce client..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <button className="w-full mt-3 bg-slate-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
              Enregistrer la note
            </button>
          </div>*/}
        </div>

        {/* Right Panel: Identity Verification */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-900">Inspection du document d'identité</h3>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-md border border-emerald-100 transition-colors">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Approuver
                </button>
                <button 
                  onClick={handleDeleteClient}
                  disabled={loading}
                  className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-md border border-rose-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Supprimer le client
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="relative aspect-video rounded-xl bg-slate-900 overflow-hidden group shadow-inner">
                {identityDocument && getImageUrl(identityDocument.filePath) ? (
                  <>
                    <img src={getImageUrl(identityDocument.filePath)!} alt="Identity Document" className="w-full h-full object-contain opacity-90" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleOpenImage(getImageUrl(identityDocument.filePath))}
                        className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/30 transition-all"
                      >
                        <Maximize2 className="w-6 h-6" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <p className="text-sm">No document available</p>
                  </div>
                )}
                <div className="absolute bottom-4 right-4 text-[10px] text-white/40 font-mono tracking-widest bg-black/30 px-2 py-1 rounded">
                  AUTHENTICATED_PREVIEW_ONLY
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-50">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Type de document</p>
                    <p className="text-sm font-semibold text-slate-900 capitalize">
                      {identityDocument?.identityType?.replace('_', ' ') || client?.documentType || '-'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50">
                    <Calendar className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date de téléversement</p>
                    <p className="text-sm font-semibold text-slate-900">{formatDateFr(client.uploadDate || client.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-50">
                    <HardDrive className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Taille du fichier</p>
                    <p className="text-sm font-semibold text-slate-900">{client.documentSize || '-'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-purple-50">
                    <Download className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Téléchargements</p>
                    <p className="text-sm font-semibold text-slate-900">{identityDocument?.downloadCount || 0} fois</p>
                  </div>
                </div>
              </div>

              {identityDocument && (
                <div className="mt-6">
                  <button 
                    onClick={handleDownloadDocument}
                    disabled={isDownloading}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white px-4 py-3 rounded-lg text-sm font-medium transition-colors shadow-sm"
                  >
                    <Download className="w-4 h-4" />
                    {isDownloading ? 'Téléchargement...' : 'Télécharger le document d\'identité'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Action Log Card */}
          {/* <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-6">Historique de vérification</h3>
            <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-slate-100">
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-white bg-blue-600 shadow-sm"></div>
                <p className="text-sm font-semibold text-slate-900">Demande d'analyse du document</p>
                <p className="text-xs text-slate-500 mt-0.5">{formatDateFr(client.uploadDate || client.createdAt)} • Système automatisé</p>
              </div>
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-white bg-slate-200 shadow-sm"></div>
                <p className="text-sm font-semibold text-slate-900">Profil créé dans le système</p>
                <p className="text-xs text-slate-500 mt-0.5">{formatDateFr(client.createdDate)} • Portail d'inscription</p>
              </div>
            </div>
          </div> */}
        </div>

      </div>

      {showEditForm && client && (
        <EditClientForm 
          client={client}
          onSuccess={handleEditSuccess}
          onCancel={() => setShowEditForm(false)}
        />
      )}

      {imageViewerOpen && viewingImage && (
        <ImageViewer 
          imageUrl={viewingImage} 
          alt="Identity Document" 
          onClose={() => setImageViewerOpen(false)}
        />
      )}
    </div>
  );
};

export default ClientDetail;
