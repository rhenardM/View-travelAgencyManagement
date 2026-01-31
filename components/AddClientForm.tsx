import React, { useState } from 'react';
import { ClientService, ClientCreatePayload } from '../src/services/client.service';

interface AddClientFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const initialState: ClientCreatePayload = {
  name: '',
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  adresse: '',
  identityType: '',
  profilePicture: null,
  identityFile: null as any,
};

const AddClientForm: React.FC<AddClientFormProps> = ({ onSuccess, onCancel }) => {
  const [form, setForm] = useState<ClientCreatePayload>(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, files } = e.target as any;
    if (files) {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await ClientService.create(form);
      onSuccess();
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Erreur lors de la création du client');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl p-8 w-full max-w-2xl space-y-6 relative">
        <button type="button" onClick={onCancel} className="absolute top-4 right-4 text-slate-400 hover:text-slate-900">✕</button>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Add New Client</h2>
        {error && <div className="text-xs text-rose-600 font-semibold bg-rose-50 border border-rose-100 rounded-lg px-3 py-2">{error}</div>}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Name</label>
            <input name="name" value={form.name} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">First Name</label>
            <input name="firstName" value={form.firstName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Last Name</label>
            <input name="lastName" value={form.lastName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Email</label>
            <input name="email" value={form.email} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Address</label>
            <input name="adresse" value={form.adresse} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Identity Type</label>
            <input name="identityType" value={form.identityType} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Profile Picture</label>
            <input name="profilePicture" type="file" accept="image/*" onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">Identity File</label>
            <input name="identityFile" type="file" accept="image/*,.pdf" onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg" />
          </div>
        </div>
        <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-lg mt-4">
          {loading ? 'Adding...' : 'Add Client'}
        </button>
      </form>
    </div>
  );
};

export default AddClientForm;
