import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ShieldCheck, 
  FileText, 
  BarChart3, 
  Settings, 
  Search, 
  Bell, 
  ChevronDown,
  Menu,
  X,
  LogOut,
  User,
  ChevronLeft
} from 'lucide-react';
import { View, AuthUser } from './types';
import { UserService } from './src/services/user.service';
import { AuthService } from './src/services/auth.service';
import { getImageUrl } from './src/utils/imageHelper';
// import { mockClients } from './mockData';
import DashboardHome from './views/DashboardHome';
import ClientsList from './views/ClientsList';
import ClientDetail from './views/ClientDetail';
import Login from './views/Login';
import Register from './views/Register';
import UserProfile from './views/UserProfile';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>(View.Login);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Vérifier si l'utilisateur est déjà connecté au chargement
  useEffect(() => {
    const checkAuth = async () => {
      const token = AuthService.getToken();
      if (token) {
        try {
          const userData = await UserService.me();
          console.log('User data loaded:', {
            firstName: userData.firstName,
            lastName: userData.lastName,
            profilePicturePath: userData.profilePicturePath
          });
          
          const avatarUrl = userData.profilePicturePath 
            ? getImageUrl(userData.profilePicturePath)
            : null;
          
          console.log('Avatar URL:', avatarUrl);
          
          setUser({
            ...userData,
            name: userData.firstName && userData.lastName 
              ? `${userData.firstName} ${userData.lastName}`.trim() 
              : userData.email,
            role: userData.roles?.[0]?.replace('ROLE_', '') || 'USER',
            avatar: avatarUrl ? `${avatarUrl}?t=${Date.now()}` : undefined,
          });
          setIsAuthenticated(true);
          setCurrentView(View.Dashboard);
        } catch (e) {
          console.error('Auth check failed:', e);
          // Token invalide, nettoyer
          AuthService.logout();
          setIsAuthenticated(false);
          setUser(null);
          setCurrentView(View.Login);
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const navigation = [
    { id: View.Dashboard, label: 'Tableau de bord', icon: LayoutDashboard },
    { id: View.Clients, label: 'Clients', icon: Users },
    { id: View.Verifications, label: 'Vérifications', icon: ShieldCheck },
    { id: View.Documents, label: 'Documents', icon: FileText },
    { id: View.Reports, label: 'Rapports', icon: BarChart3 },
    { id: View.UserProfile, label: 'Mon Profil', icon: Settings },
  ];

  const handleLogin = async () => {
    setIsAuthenticated(true);
    try {
      const userData = await UserService.me();
      console.log('Login - User data:', {
        firstName: userData.firstName,
        lastName: userData.lastName,
        profilePicturePath: userData.profilePicturePath
      });
      
      const avatarUrl = userData.profilePicturePath 
        ? getImageUrl(userData.profilePicturePath)
        : null;
      
      console.log('Login - Avatar URL:', avatarUrl);
      
      setUser({
        ...userData,
        name: userData.firstName && userData.lastName 
          ? `${userData.firstName} ${userData.lastName}`.trim() 
          : userData.email,
        role: userData.roles?.[0]?.replace('ROLE_', '') || 'USER',
        avatar: avatarUrl ? `${avatarUrl}?t=${Date.now()}` : undefined,
      });
    } catch (e) {
      console.error('Failed to fetch user data:', e);
      setUser(null);
    }
    setCurrentView(View.Dashboard);
  };

  const handleLogout = () => {
    AuthService.logout();
    setIsAuthenticated(false);
    setUser(null);
    setCurrentView(View.Login);
  };

  const handleViewClient = (id: string) => {
    setSelectedClientId(id);
    setCurrentView(View.ClientDetail);
  };

  const handleProfileUpdate = async () => {
    // Recharger les infos utilisateur après mise à jour du profil
    console.log('Profile update triggered, reloading user data...');
    try {
      const userData = await UserService.me();
      console.log('Profile update - User data:', {
        firstName: userData.firstName,
        lastName: userData.lastName,
        profilePicturePath: userData.profilePicturePath,
        fullData: userData
      });
      
      const avatarUrl = userData.profilePicturePath 
        ? getImageUrl(userData.profilePicturePath)
        : null;
      
      const finalAvatarUrl = avatarUrl ? `${avatarUrl}?t=${Date.now()}` : undefined;
      
      console.log('Profile update - Avatar details:', {
        profilePicturePath: userData.profilePicturePath,
        avatarUrl,
        finalAvatarUrl,
        timestamp: Date.now()
      });
      
      setUser({
        ...userData,
        name: userData.firstName && userData.lastName 
          ? `${userData.firstName} ${userData.lastName}`.trim() 
          : userData.email,
        role: userData.roles?.[0]?.replace('ROLE_', '') || 'USER',
        avatar: finalAvatarUrl,
      });
      
      console.log('User state updated successfully');
    } catch (e) {
      console.error('Failed to refresh user data:', e);
    }
  };



  const renderView = () => {
    if (!isAuthenticated) {
      if (currentView === View.Register) {
        return <Register onRegister={handleLogin} onNavigate={setCurrentView} />;
      }
      return <Login onLogin={handleLogin} onNavigate={setCurrentView} />;
    }

    switch (currentView) {
      case View.Dashboard:
        return <DashboardHome />;
      case View.Clients:
        return <ClientsList onViewClient={handleViewClient} />;
      case View.ClientDetail:
        return selectedClientId ? (
          <ClientDetail clientId={selectedClientId} onBack={() => setCurrentView(View.Clients)} />
        ) : <ClientsList onViewClient={handleViewClient} />;
      case View.UserProfile:
        return user ? <UserProfile currentUser={user} onProfileUpdate={handleProfileUpdate} /> : <div>Loading...</div>;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 py-20">
            <BarChart3 className="w-16 h-16 opacity-20 mb-4" />
            <h2 className="text-xl font-semibold">En construction</h2>
            <p className="text-sm">Ce module fera partie de la prochaine version.</p>
          </div>
        );
    }
  };

  // Afficher un loader pendant la vérification de la session
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return renderView();
  }

  return (
    <div className="min-h-screen flex bg-[#F9FAFB] text-slate-900">
      
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 bg-slate-900 transition-all duration-300 transform lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} ${isCollapsed ? 'w-20' : 'w-64'} border-r border-slate-800`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              {!isCollapsed && <span className="text-xl font-bold text-white tracking-tight">Gestion</span>}
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)} 
              className="hidden lg:block text-slate-400 hover:text-white hover:bg-slate-800 p-1.5 rounded-md transition-all"
              title={isCollapsed ? 'Étendre' : 'Réduire'}
            >
              <ChevronLeft className={`w-5 h-5 transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-1">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  if (window.innerWidth < 1024) setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 rounded-lg text-sm font-medium transition-all ${
                  isCollapsed ? 'justify-center px-4 py-2.5' : 'px-4 py-2.5'
                } ${
                  currentView === item.id 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
                title={isCollapsed ? item.label : ''}
              >
                <item.icon className="w-5 h-5" />
                {!isCollapsed && item.label}
              </button>
            ))}
          </nav>

          {/* User Bottom Section */}
          <div className="p-4 border-t border-slate-800">
            {isCollapsed ? (
              <div className="flex flex-col items-center gap-2">
                {user?.avatar ? (
                  <img src={user.avatar} alt="" className="w-9 h-9 rounded-full bg-slate-700 object-cover" title={user?.name || ''} />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold" title={user?.name || ''}>
                    {user?.name?.charAt(0) || '?'}
                  </div>
                )}
                <button 
                  onClick={handleLogout}
                  className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                  title="Déconnexion"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="bg-slate-800/50 rounded-xl p-3 flex items-center gap-3">
                {user?.avatar ? (
                  <img src={user.avatar} alt="" className="w-9 h-9 rounded-full bg-slate-700 object-cover" />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                    {user?.name?.charAt(0) || '?'}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white truncate">{user?.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user?.role}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="text-slate-500 hover:text-rose-400 transition-colors"
                  title="Déconnexion"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 transition-all duration-300 ${isCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
          <div className="px-4 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-500">
                <Menu className="w-6 h-6" />
              </button>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg group focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
                <Search className="w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Recherche globale..." 
                  className="bg-transparent border-none outline-none text-xs w-64 placeholder:text-slate-400"
                />
                <span className="text-[10px] font-bold text-slate-300 bg-white border border-slate-100 px-1 py-0.5 rounded">⌘K</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
              </button>
              <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
              <button className="flex items-center gap-2 pl-2 group">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-900">{user?.name}</p>
                  <p className="text-[10px] text-slate-500">{user?.role}</p>
                </div>
                {user?.avatar ? (
                  <img src={user.avatar} alt="" className="w-8 h-8 rounded-lg bg-slate-100 ring-2 ring-transparent group-hover:ring-blue-100 transition-all object-cover" />
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold ring-2 ring-transparent group-hover:ring-blue-100 transition-all">
                    {user?.name?.charAt(0) || '?'}
                  </div>
                )}
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
              </button>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="p-4 lg:p-8 max-w-7xl mx-auto min-h-[calc(100vh-64px)]">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
