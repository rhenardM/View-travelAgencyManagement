import React, { useState, useEffect } from 'react';
import { ClientService, ClientUpdatePayload } from '../src/services/client.service';
import { Client } from '../types';

interface EditClientFormProps {
  client: Client;
  onSuccess: () => void;
  onCancel: () => void;
}

const EditClientForm: React.FC<EditClientFormProps> = ({ client, onSuccess, onCancel }) => {
  const [form, setForm] = useState({
    name: client.name || '',
    firstName: client.firstName || '',
    lastName: client.lastName || '',
    phone: client.phone || '',
    email: client.email || '',
    adresse: client.address || '',
    identityType: client.identityProofs?.[0]?.type || '',
  });
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [identityFile, setIdentityFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      if (name === 'profilePicture') {
        setProfilePicture(files[0]);
      } else if (name === 'identityFile') {
        setIdentityFile(files[0]);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setLoading(true);
    setError(null);
    try {
      const payload: ClientUpdatePayload = {
        ...form,
        profilePicture: profilePicture,
        identityFile: identityFile,
      };
      await ClientService.update(client.id, payload);
      onSuccess();
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Erreur lors de la modification du client');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl p-8 w-full max-w-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
        <button type="button" onClick={onCancel} className="absolute top-4 right-4 text-slate-400 hover:text-slate-900">✕</button>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Modifier le client</h2>
        {error && <div className="text-xs text-rose-600 font-semibold bg-rose-50 border border-rose-100 rounded-lg px-3 py-2">{error}</div>}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Nom *</label>
            <input name="name" value={form.name} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Prénom</label>
            <input name="firstName" value={form.firstName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Nom de famille</label>
            <input name="lastName" value={form.lastName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Téléphone</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Adresse</label>
            <input name="adresse" value={form.adresse} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Type d'identité</label>
            <select name="identityType" value={form.identityType} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg bg-white">
              <option value="">Sélectionner un type...</option>
              <option value="passport">Passeport</option>
              <option value="id_card">Carte d'identité</option>
              <option value="driver_license">Permis de conduire</option>
              <option value="residence_permit">Titre de séjour</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Photo de profil (Optionnel)</label>
            <input name="profilePicture" type="file" accept="image/*" onChange={handleFileChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
            {profilePicture && <p className="text-xs text-green-600 mt-1">✓ {profilePicture.name}</p>}
            {!profilePicture && client.profilePicturePath && <p className="text-xs text-slate-500 mt-1">Image actuelle téléversée</p>}
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Fichier d'identité (Optionnel)</label>
            <input name="identityFile" type="file" accept="image/*,.pdf" onChange={handleFileChange} className="w-full px-3 py-2 border rounded-lg text-sm" />
            {identityFile && <p className="text-xs text-green-600 mt-1">✓ {identityFile.name}</p>}
            {!identityFile && client.identityProofs?.[0] && <p className="text-xs text-slate-500 mt-1">Document actuel téléversé</p>}
          </div>
        </div>
        <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-lg mt-4">
          {loading ? 'Modification en cours...' : 'Modifier le client'}
        </button>
      </form>
    </div>
  );
};

export default EditClientForm;
