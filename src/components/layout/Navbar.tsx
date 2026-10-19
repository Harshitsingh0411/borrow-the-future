import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';
import { Menu, X, PlusCircle, ShieldCheck, User as UserIcon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentPath, navigate, currentUser, activeRole, setActiveRole } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Explore', path: '/explore' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Admin', path: '/admin' },
  ];

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FBFBFA]/95 backdrop-blur-md border-b border-stone-200">
      {/* Strict 3-Zone Top Bar Contract */}
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
        
        {/* Zone 1: Brand Wordmark (single element, zero clutter) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleNavClick('/')}
            className="group flex items-center gap-2.5 text-left cursor-pointer focus:outline-none"
            aria-label="Borrow the Future Home"
          >
            <div className="w-8 h-8 rounded-lg bg-[#143628] flex items-center justify-center text-white font-bold text-base transition-transform group-hover:scale-105">
              B
            </div>
            <span className="text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap">
              Borrow the Future
            </span>
          </button>
        </div>

        {/* Zone 2: 4 Clean Single-Line Text Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
          {navLinks.map((link) => {
            const isActive = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
            return (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`transition-colors whitespace-nowrap shrink-0 hover:text-stone-950 cursor-pointer ${
                  isActive ? 'text-[#143628] font-semibold' : 'text-stone-600'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & User Session Controls */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {/* Quick role switcher for demo evaluation */}
          <div className="hidden lg:flex items-center gap-1 p-0.5 bg-stone-200/70 rounded-lg text-xs font-medium text-stone-600">
            <button
              onClick={() => setActiveRole('borrower')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                activeRole === 'borrower'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'hover:text-stone-900'
              }`}
            >
              Borrower
            </button>
            <button
              onClick={() => setActiveRole('lender')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                activeRole === 'lender'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold'
                  : 'hover:text-stone-900'
              }`}
            >
              Owner
            </button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handleNavClick('/dashboard/listings?new=true')}
            leftIcon={<PlusCircle className="w-4 h-4 text-[#143628]" />}
          >
            List an Item
          </Button>

          <button
            onClick={() => handleNavClick('/dashboard/profile')}
            className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer text-stone-700"
            title="Profile & Settings"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-full object-cover border border-stone-200"
            />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-stone-700 hover:text-stone-900 hover:bg-stone-100 rounded-lg focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  currentPath === link.path ? 'bg-stone-100 text-[#143628] font-semibold' : 'text-stone-700'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 border-t border-stone-100 flex flex-col gap-2">
              <Button
                variant="primary"
                size="md"
                fullWidth
                onClick={() => handleNavClick('/dashboard/listings?new=true')}
                leftIcon={<PlusCircle className="w-4 h-4" />}
              >
                List an Item
              </Button>
              <Button
                variant="outline"
                size="md"
                fullWidth
                onClick={() => handleNavClick('/login')}
              >
                Sign In / Switch Account
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
