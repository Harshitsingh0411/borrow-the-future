import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { ItemDetailPage } from './pages/ItemDetailPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardOverviewPage } from './pages/DashboardOverviewPage';
import { DashboardListingsPage } from './pages/DashboardListingsPage';
import { DashboardBookingsPage } from './pages/DashboardBookingsPage';
import { DashboardProfilePage } from './pages/DashboardProfilePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { EmptyState } from './components/common/EmptyState';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

const RouterView: React.FC = () => {
  const { currentPath, navigate, toast } = useApp();

  const renderRoute = () => {
    // 1. Homepage
    if (currentPath === '/' || currentPath === '') {
      return <HomePage />;
    }

    // 2. Explore
    if (currentPath === '/explore' || currentPath.startsWith('/explore?')) {
      return <ExplorePage />;
    }

    // 3. Item Details: /item/:id
    if (currentPath.startsWith('/item/')) {
      const parts = currentPath.split('/');
      const itemId = parts[2]?.split('?')[0];
      return <ItemDetailPage itemId={itemId || 'item-1'} />;
    }

    // 4. How It Works
    if (currentPath === '/how-it-works' || currentPath.startsWith('/how-it-works#')) {
      return <HowItWorksPage />;
    }

    // 5. Login
    if (currentPath === '/login') {
      return <LoginPage />;
    }

    // 6. Register
    if (currentPath === '/register') {
      return <RegisterPage />;
    }

    // 7. Dashboard Overview
    if (currentPath === '/dashboard') {
      return <DashboardOverviewPage />;
    }

    // 8. Dashboard Listings
    if (currentPath === '/dashboard/listings' || currentPath.startsWith('/dashboard/listings?')) {
      return <DashboardListingsPage />;
    }

    // 9. Dashboard Bookings
    if (currentPath === '/dashboard/bookings' || currentPath.startsWith('/dashboard/bookings?')) {
      return <DashboardBookingsPage />;
    }

    // 10. Dashboard Profile
    if (currentPath === '/dashboard/profile') {
      return <DashboardProfilePage />;
    }

    // 11. Admin
    if (currentPath === '/admin') {
      return <AdminDashboardPage />;
    }

    // 404 Fallback
    return (
      <div className="max-w-xl mx-auto px-4 py-20">
        <EmptyState
          title="Page Not Found"
          description={`The requested page "${currentPath}" does not exist. Browse our marketplace or return to the homepage.`}
          actionLabel="Go to Homepage"
          onAction={() => navigate('/')}
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFA] text-[#1C1917]">
      <Navbar />
      
      <main className="flex-1">
        {renderRoute()}
      </main>

      <Footer />

      {/* Global Toast Notification */}
      {toast && (
        <aside
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-stone-900 text-white rounded-xl shadow-2xl border border-stone-800 text-xs font-medium animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
          {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />}
          {toast.type === 'info' && <Info className="w-4 h-4 text-sky-400 shrink-0" />}
          <span>{toast.message}</span>
        </aside>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <RouterView />
    </AppProvider>
  );
}
