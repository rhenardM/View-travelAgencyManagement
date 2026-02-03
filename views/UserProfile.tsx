import React, { useState, useEffect } from 'react';
import { User, Camera, Save, Users as UsersIcon, UserPlus } from 'lucide-react';
import { useProfile } from '../src/hooks/useProfile';
import { AdminService } from '../src/services/admin.service';
import { AuthService } from '../src/services/auth.service';
import { AuthUser } from '../src/types/user';
import { getImageUrl } from '../src/utils/imageHelper';

interface UserProfileProps {
  currentUser: AuthUser;
  onProfileUpdate?: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ currentUser, onProfileUpdate }) => {
  const { profile, loading, error, fetchProfile, updateProfile } = useProfile();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Pour les admins
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [newUser, setNewUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    roles: ['ROLE_USER']
  });

  const isSuperAdmin = currentUser.roles?.includes('ROLE_SUPER_ADMIN');
  const isAdmin = currentUser.roles?.includes('ROLE_ADMIN') || isSuperAdmin;

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    if (profile) {
      setFirstName(profile.firstName || '');
      setLastName(profile.lastName || '');
      setEmail(profile.email || '');
    }
  }, [profile]);

  // Charger la liste des utilisateurs si super admin
  useEffect(() => {
    if (isSuperAdmin) {
      setLoadingUsers(true);
      AdminService.getUsers()
        .then(setUsers)
        .catch(console.error)
        .finally(() => setLoadingUsers(false));
    }
  }, [isSuperAdmin]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePicture(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSuccessMessage(null);

    try {
      const formData = new FormData();
      formData.append('firstName', firstName);
      formData.append('lastName', lastName);
      formData.append('email', email);
      if (profilePicture) {
        console.log('Uploading profile picture:', profilePicture.name);
        formData.append('profilePicture', profilePicture);
      }

      console.log('Updating profile with data:', { firstName, lastName, email, hasPhoto: !!profilePicture });
      const result = await updateProfile(formData);
      console.log('Profile updated, result:', result);
      
      setSuccessMessage('Profil mis à jour avec succès !');
      setProfilePicture(null);
      setPreviewUrl(null);
      
      // Attendre un peu que le serveur enregistre l'image
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Notifier App.tsx pour rafraîchir les infos utilisateur
      if (onProfileUpdate) {
        console.log('Calling onProfileUpdate callback...');
        await onProfileUpdate();
        console.log('onProfileUpdate callback completed');
      } else {
        console.warn('onProfileUpdate callback not provided!');
      }
      
      // Recharger le profil
      setTimeout(() => {
        fetchProfile();
        setSuccessMessage(null);
      }, 1500);
    } catch (err: any) {
      console.error('Error updating profile:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newUser.firstName || !newUser.lastName || !newUser.email || !newUser.password) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    setIsSaving(true);
    try {
      await AuthService.register(newUser);
      alert('Utilisateur créé avec succès !');
      setShowAddUserForm(false);
      setNewUser({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        roles: ['ROLE_USER']
      });
      
      // Recharger la liste si super admin
      if (isSuperAdmin) {
        const updatedUsers = await AdminService.getUsers();
        setUsers(updatedUsers);
      }
    } catch (err: any) {
      alert(err?.response?.data?.error || 'Erreur lors de la création de l\'utilisateur');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Mon Profil</h1>
        <p className="text-slate-500 text-sm mt-1">Gérez vos informations personnelles</p>
      </div>

      {/* Profil Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Photo de profil */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <User className="w-4 h-4" />
            Photo de profil
          </h3>
          <div className="flex flex-col items-center">
            <div className="relative">
              {previewUrl || profile?.profilePicturePath ? (
                <img
                  src={previewUrl || getImageUrl(profile?.profilePicturePath) || ''}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-slate-100"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                  {firstName?.charAt(0) || email?.charAt(0) || '?'}
                </div>
              )}
              <label className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full cursor-pointer shadow-lg transition-colors">
                <Camera className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-xs text-slate-500 mt-4 text-center">
              Formats acceptés: JPG, PNG<br />
              Taille max: 5MB
            </p>
          </div>
        </div>

        {/* Informations personnelles */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-4">Informations personnelles</h3>
          
          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg text-sm">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Prénom
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nom
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Rôles
              </label>
              <div className="flex gap-2">
                {currentUser.roles?.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                  >
                    {role.replace('ROLE_', '')}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSaving || loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white px-4 py-3 rounded-lg font-medium transition-colors shadow-sm"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </button>
          </form>
        </div>
      </div>

      {/* Section Admin - Ajouter un utilisateur */}
      {isAdmin && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              Gestion des utilisateurs
            </h3>
            {!showAddUserForm && (
              <button
                onClick={() => setShowAddUserForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
              >
                + Ajouter un utilisateur
              </button>
            )}
          </div>

          {showAddUserForm && (
            <form onSubmit={handleAddUser} className="space-y-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Prénom
                  </label>
                  <input
                    type="text"
                    value={newUser.firstName}
                    onChange={(e) => setNewUser({ ...newUser, firstName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Nom
                  </label>
                  <input
                    type="text"
                    value={newUser.lastName}
                    onChange={(e) => setNewUser({ ...newUser, lastName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Mot de passe
                </label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  required
                  minLength={6}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Rôle
                </label>
                <select
                  value={newUser.roles[0]}
                  onChange={(e) => setNewUser({ ...newUser, roles: [e.target.value] })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                >
                  <option value="ROLE_USER">Utilisateur</option>
                  {isSuperAdmin && <option value="ROLE_ADMIN">Administrateur</option>}
                </select>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  {isSaving ? 'Création...' : 'Créer l\'utilisateur'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddUserForm(false);
                    setNewUser({
                      firstName: '',
                      lastName: '',
                      email: '',
                      password: '',
                      roles: ['ROLE_USER']
                    });
                  }}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Section Super Admin - Liste des utilisateurs */}
      {isSuperAdmin && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <UsersIcon className="w-4 h-4" />
            Liste des utilisateurs
          </h3>

          {loadingUsers ? (
            <div className="text-center text-blue-600 text-sm py-4">Chargement...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[11px] font-bold tracking-wider border-b border-slate-100">
                  <tr>
                    <th className="px-4 py-3">Utilisateur</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Rôles</th>
                    <th className="px-4 py-3">ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {user.profilePicturePath ? (
                            <img
                              src={getImageUrl(user.profilePicturePath) || ''}
                              alt="Profile"
                              className="w-8 h-8 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                              {user.firstName?.charAt(0) || user.email?.charAt(0) || '?'}
                            </div>
                          )}
                          <div>
                            <p className="text-sm font-medium text-slate-900">
                              {user.firstName} {user.lastName}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-slate-700">{user.email}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          {user.roles?.map((role) => (
                            <span
                              key={role}
                              className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium"
                            >
                              {role.replace('ROLE_', '')}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs text-slate-500 font-mono">{user.id}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UserProfile;
