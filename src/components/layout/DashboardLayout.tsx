import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  Package, 
  CalendarClock, 
  UserCircle, 
  ShieldCheck, 
  Sparkles,
  ArrowRightLeft
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  title,
  subtitle,
  action,
}) => {
  const { currentPath, navigate, currentUser, activeRole, setActiveRole } = useApp();

  const navItems = [
    { label: 'Overview', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'Listed Gear', path: '/dashboard/listings', icon: <Package className="w-4 h-4" /> },
    { label: 'Reservations', path: '/dashboard/bookings', icon: <CalendarClock className="w-4 h-4" /> },
    { label: 'Profile & Trust', path: '/dashboard/profile', icon: <UserCircle className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top role mode bar */}
      <div className="mb-6 bg-white border border-stone-200/90 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            referrerPolicy="no-referrer"
            className="w-11 h-11 rounded-full object-cover border-2 border-stone-100"
          />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-stone-900">{currentUser.name}</h2>
              <span className="text-xs bg-[#E8EFE9] text-[#143628] font-semibold px-2 py-0.5 rounded">
                Verified Member
              </span>
            </div>
            <p className="text-xs text-stone-500">{currentUser.location}</p>
          </div>
        </div>

        {/* Role toggle */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-stone-500">
            <ArrowRightLeft className="w-3.5 h-3.5 text-stone-400" />
            <span>Dashboard view:</span>
          </div>
          <div className="p-1 bg-stone-100 rounded-lg flex items-center gap-1 text-xs font-medium">
            <button
              onClick={() => setActiveRole('borrower')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                activeRole === 'borrower'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Borrower View
            </button>
            <button
              onClick={() => setActiveRole('lender')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                activeRole === 'lender'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Owner View
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-stone-200 rounded-xl p-3 space-y-1">
          <div className="px-3 py-2 text-[11px] font-semibold text-stone-700 uppercase tracking-wider">
            Workspace
          </div>
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#143628] text-white shadow-xs'
                    : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-3 mt-3 border-t border-stone-100">
            <button
              onClick={() => navigate('/admin')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-stone-500 hover:bg-stone-50 hover:text-stone-900 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Moderation Console</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-9 space-y-6">
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-stone-900">{title}</h1>
              {subtitle && <p className="text-sm text-stone-500 mt-1">{subtitle}</p>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>

          {children}
        </main>
      </div>
    </div>
  );
};
