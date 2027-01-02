import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getProfilePhotoUrl } from '../utils/profilePhoto';
import {
  LayoutDashboard,
  CheckSquare,
  CreditCard,
  Sparkles,
  LogOut,
  GraduationCap,
  PanelLeftClose,
  PanelLeftOpen,
  Cpu,
  UserCircle,
  Menu,
  X,
  Download,
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('sidebar-collapsed') === 'true');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const profilePhotoUrl = getProfilePhotoUrl(user?.profilePhoto);

  useEffect(() => {
    const handleBeforeInstall = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const handleAppInstalled = () => setInstallPrompt(null);

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const toggleCollapsed = () => {
    setCollapsed((current) => {
      localStorage.setItem('sidebar-collapsed', String(!current));
      return !current;
    });
  };

  const handleLogout = async () => {
    setMobileOpen(false);
    await logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const navItem = (to, Icon, label, iconColor = 'text-indigo-400', isMobileDrawer = false) => (
    <Link
      key={to}
      to={to}
      onClick={() => isMobileDrawer && setMobileOpen(false)}
      title={collapsed && !isMobileDrawer ? label : undefined}
      className={`flex items-center space-x-3 p-3 rounded-xl transition text-sm font-medium ${
        isActive(to)
          ? 'bg-indigo-600 text-white shadow-sm'
          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
      } ${collapsed && !isMobileDrawer ? 'justify-center' : ''}`}
    >
      <Icon className={`w-4 h-4 shrink-0 ${isActive(to) ? 'text-white' : iconColor}`} />
      {(!collapsed || isMobileDrawer) && <span>{label}</span>}
    </Link>
  );

  const getProfilePath = () => {
    const roleMap = {
      admin: '/admin/profile',
      teacher: '/teacher/profile',
      student: '/student/profile',
      parent: '/parent/profile',
    };
    return roleMap[user?.role] || '/login';
  };

  const getBottomNavItems = () => {
    if (user?.role === 'admin') {
      return [
        { to: '/admin/dashboard', Icon: LayoutDashboard, label: 'Home' },
        { to: '/teacher/attendance', Icon: CheckSquare, label: 'Attend' },
        { to: '/admin/futuristic-campus', Icon: Cpu, label: 'Campus' },
        { to: '/admin/profile', Icon: UserCircle, label: 'Profile' },
      ];
    }
    if (user?.role === 'teacher') {
      return [
        { to: '/teacher/dashboard', Icon: LayoutDashboard, label: 'Home' },
        { to: '/teacher/attendance', Icon: CheckSquare, label: 'Attend' },
        { to: '/teacher/ai-quiz', Icon: Sparkles, label: 'AI Quiz' },
        { to: '/teacher/profile', Icon: UserCircle, label: 'Profile' },
      ];
    }
    if (user?.role === 'student') {
      return [
        { to: '/student/dashboard', Icon: LayoutDashboard, label: 'Home' },
        { to: '/student/futuristic-campus', Icon: Sparkles, label: 'Copilot' },
        { to: '/student/profile', Icon: UserCircle, label: 'Profile' },
      ];
    }
    if (user?.role === 'parent') {
      return [
        { to: '/parent/dashboard', Icon: CreditCard, label: 'Home' },
        { to: '/parent/futuristic-campus', Icon: Sparkles, label: 'AI Pulse' },
        { to: '/parent/profile', Icon: UserCircle, label: 'Profile' },
      ];
    }
    return [];
  };

  const renderNavLinks = (isMobileDrawer = false) => (
    <nav className="space-y-1">
      {user?.role === 'admin' && (
        <>
          {navItem('/admin/dashboard', LayoutDashboard, 'Admin Dashboard', 'text-indigo-400', isMobileDrawer)}
          {navItem('/admin/futuristic-campus', Cpu, 'Campus Insights', 'text-purple-400', isMobileDrawer)}
          {navItem('/admin/profile', UserCircle, 'My Profile & Security', 'text-sky-400', isMobileDrawer)}
        </>
      )}

      {['admin', 'teacher'].includes(user?.role) && (
        <>
          {(!collapsed || isMobileDrawer) && user?.role === 'teacher' && (
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 pt-2 pb-1">
              Teaching Tools
            </p>
          )}
          {user?.role === 'teacher' &&
            navItem('/teacher/dashboard', LayoutDashboard, 'Teacher Workspace', 'text-emerald-400', isMobileDrawer)}
          {navItem('/teacher/attendance', CheckSquare, 'Attendance Manager', 'text-emerald-400', isMobileDrawer)}
          {navItem('/teacher/ai-quiz', Sparkles, 'AI Quiz Generator', 'text-amber-400', isMobileDrawer)}
          {navItem('/teacher/futuristic-campus', Cpu, 'Teaching Insights', 'text-purple-400', isMobileDrawer)}
          {user?.role === 'teacher' &&
            navItem('/teacher/profile', UserCircle, 'My Profile & Security', 'text-sky-400', isMobileDrawer)}
        </>
      )}

      {user?.role === 'student' && (
        <>
          {navItem('/student/dashboard', LayoutDashboard, 'Student Dashboard', 'text-sky-400', isMobileDrawer)}
          {navItem('/student/futuristic-campus', Sparkles, 'Study Assistant', 'text-amber-400', isMobileDrawer)}
          {navItem('/student/profile', UserCircle, 'My Profile & Security', 'text-sky-400', isMobileDrawer)}
        </>
      )}

      {user?.role === 'parent' && (
        <>
          {navItem('/parent/dashboard', CreditCard, 'Parent Dashboard', 'text-sky-400', isMobileDrawer)}
          {navItem('/parent/futuristic-campus', Sparkles, 'Parent Insights', 'text-sky-400', isMobileDrawer)}
          {navItem('/parent/profile', UserCircle, 'My Profile & Security', 'text-purple-400', isMobileDrawer)}
        </>
      )}
    </nav>
  );

  const renderUserCard = (isMobileDrawer = false) => (
    <div className="border-t border-slate-800 pt-4">
      {(!collapsed || isMobileDrawer) && (
        <div className="px-2 mb-3 bg-slate-800/40 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2">
            {profilePhotoUrl ? (
              <img src={profilePhotoUrl} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
                <span className="text-sm font-black text-white">{user?.name?.charAt(0)?.toUpperCase() || '?'}</span>
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-200 truncate">{user?.name}</p>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-indigo-400 capitalize font-medium">{user?.role} Portal</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 ml-2 shrink-0"></span>
              </div>
            </div>
          </div>
        </div>
      )}
      {installPrompt && (
        <button
          type="button"
          onClick={handleInstallApp}
          title={collapsed && !isMobileDrawer ? 'Install App' : undefined}
          aria-label="Install App"
          className={`w-full mb-2 flex items-center ${collapsed && !isMobileDrawer ? 'justify-center' : 'space-x-3'} p-3 rounded-xl bg-indigo-600/15 text-indigo-300 hover:bg-indigo-600 hover:text-white transition font-semibold text-sm`}
        >
          <Download className="w-4 h-4 shrink-0" />
          {(!collapsed || isMobileDrawer) && <span>Install App</span>}
        </button>
      )}
      <button
        type="button"
        onClick={handleLogout}
        title={collapsed && !isMobileDrawer ? 'Sign Out' : undefined}
        aria-label="Sign Out"
        className={`w-full flex items-center ${collapsed && !isMobileDrawer ? 'justify-center' : 'space-x-3'} p-3 rounded-xl bg-red-600/10 text-red-400 hover:bg-red-600 hover:text-white transition font-semibold text-sm`}
      >
        <LogOut className="w-4 h-4 shrink-0" />
        {(!collapsed || isMobileDrawer) && <span>Sign Out</span>}
      </button>
    </div>
  );

  const bottomItems = getBottomNavItems();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex ${collapsed ? 'w-20' : 'w-64'} bg-slate-900 text-slate-100 min-h-screen flex-col justify-between p-3 shadow-xl shrink-0 transition-[width] duration-200`}
      >
        <div>
          <div
            className={`flex items-center ${collapsed ? 'justify-center' : 'space-x-3'} px-2 py-4 mb-3 border-b border-slate-800`}
          >
            <div className="p-2 bg-indigo-600 rounded-xl shrink-0">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            {!collapsed && (
              <div>
                <span className="font-bold text-lg tracking-wide text-white block">EduPro AI</span>
                <span className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider">
                  School Management
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleCollapsed}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`mb-4 flex w-full items-center ${collapsed ? 'justify-center' : 'justify-between'} rounded-lg px-3 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 hover:text-white`}
          >
            {!collapsed && <span>Workspace</span>}
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>

          {renderNavLinks(false)}
        </div>

        {renderUserCard(false)}
      </aside>

      {/* Mobile Sticky App Header */}
      <header className="md:hidden sticky top-0 z-30 flex items-center justify-between bg-slate-900/95 backdrop-blur-md text-white px-4 py-3 pt-[calc(0.75rem+env(safe-area-inset-top))] border-b border-slate-800 shadow-md">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 active:scale-95 transition"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-1.5 bg-indigo-600 rounded-lg shrink-0">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <span className="font-bold text-sm tracking-wide text-white block truncate">EduPro AI</span>
              <span className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider block capitalize truncate">
                {user?.role || 'School'} Portal
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {installPrompt && (
            <button
              type="button"
              onClick={handleInstallApp}
              aria-label="Install App"
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 active:scale-95 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install</span>
            </button>
          )}
          <Link
            to={getProfilePath()}
            aria-label="Open profile"
          className="flex items-center gap-2 rounded-full p-0.5 ring-2 ring-indigo-500/40 shrink-0 active:scale-95 transition"
        >
            {profilePhotoUrl ? (
              <img src={profilePhotoUrl} alt="" className="h-8 w-8 rounded-full object-cover" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-xs font-black text-white">{user?.name?.charAt(0)?.toUpperCase() || '?'}</span>
              </div>
            )}
          </Link>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[82vw] bg-slate-900 text-slate-100 h-full flex flex-col justify-between p-4 shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between px-1 pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-indigo-600 rounded-xl shrink-0">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-bold text-base text-white block">EduPro AI</span>
                    <span className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider">
                      School Management
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {renderNavLinks(true)}
            </div>
            {renderUserCard(true)}
          </div>
        </div>
      )}

      {/* Mobile Fixed Bottom App Navigation Bar */}
      {bottomItems.length > 0 && (
        <nav
          aria-label="Mobile bottom navigation"
          className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(15,23,42,0.06)]"
        >
          <div className="flex items-center justify-around max-w-md mx-auto">
            {bottomItems.map(({ to, Icon, label }) => {
              const active = isActive(to);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-xl min-w-[60px] transition ${
                    active ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span
                    className={`flex items-center justify-center rounded-full px-3 py-0.5 transition ${
                      active ? 'bg-indigo-50 text-indigo-600' : ''
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-semibold leading-tight">{label}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-xl min-w-[60px] text-slate-500 hover:text-slate-800 transition"
            >
              <span className="flex items-center justify-center rounded-full px-3 py-0.5">
                <Menu className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-semibold leading-tight">Menu</span>
            </button>
          </div>
        </nav>
      )}
    </>
  );
};

export default Sidebar;
