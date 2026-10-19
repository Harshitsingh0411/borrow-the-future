import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Leaf, HeartHandshake, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigate } = useApp();

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800">
      {/* Community & Sustainability Ribbon */}
      <div className="border-b border-stone-800/80 bg-stone-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-stone-800 text-emerald-400 shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-0.5">$2,500 Owner Guarantee</h4>
                <p className="text-stone-400 text-xs leading-relaxed">
                  Every eligible peer rental is backed by our damage protection and verified identity escrow.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-stone-800 text-emerald-400 shrink-0 mt-0.5">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-0.5">Lower Consumption</h4>
                <p className="text-stone-400 text-xs leading-relaxed">
                  Borrowing tools, camping gear, and electronics reduces embodied carbon and residential clutter.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-stone-800 text-emerald-400 shrink-0 mt-0.5">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-0.5">Local Community Trust</h4>
                <p className="text-stone-400 text-xs leading-relaxed">
                  Neighbors meeting neighbors. Transparent ratings, clear handover checklists, and zero friction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-700 flex items-center justify-center text-white font-bold text-sm">
                B
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Borrow the Future
              </span>
            </div>
            <p className="text-sm text-stone-400 max-w-sm leading-relaxed">
              Access anything. Own less. A peer-to-peer borrowing marketplace enabling people to access high-quality equipment without the cost or storage burden of permanent ownership.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800/40">
                <span>San Francisco Pilot</span>
                <span className="text-stone-500">·</span>
                <span>Expanding Fall 2026</span>
              </span>
            </div>
          </div>

          {/* Marketplace Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Marketplace</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>
                <button onClick={() => navigate('/explore')} className="hover:text-white transition-colors cursor-pointer">
                  Browse All Items
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/explore?category=electronics')} className="hover:text-white transition-colors cursor-pointer">
                  Cameras & Photography
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/explore?category=outdoor')} className="hover:text-white transition-colors cursor-pointer">
                  Camp & Outdoor Gear
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/explore?category=tools')} className="hover:text-white transition-colors cursor-pointer">
                  Power Tools & Workshop
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/explore?category=audio')} className="hover:text-white transition-colors cursor-pointer">
                  Projectors & Sound
                </button>
              </li>
            </ul>
          </div>

          {/* Platform Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">How It Works</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>
                <button onClick={() => navigate('/how-it-works')} className="hover:text-white transition-colors cursor-pointer">
                  Borrowing Guide
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/how-it-works#lending')} className="hover:text-white transition-colors cursor-pointer">
                  Lender Earnings Guide
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/how-it-works#trust')} className="hover:text-white transition-colors cursor-pointer">
                  Trust & ID Verification
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/how-it-works#guarantee')} className="hover:text-white transition-colors cursor-pointer">
                  $2,500 Guarantee Terms
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/how-it-works#faq')} className="hover:text-white transition-colors cursor-pointer">
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Account & Console */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Account & Portal</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>
                <button onClick={() => navigate('/dashboard')} className="hover:text-white transition-colors cursor-pointer">
                  Member Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/dashboard/listings')} className="hover:text-white transition-colors cursor-pointer">
                  My Listed Gear
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/dashboard/bookings')} className="hover:text-white transition-colors cursor-pointer">
                  Rental Reservations
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/dashboard/profile')} className="hover:text-white transition-colors cursor-pointer">
                  Account Settings
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/admin')} className="hover:text-white transition-colors cursor-pointer">
                  Platform Moderation
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 Borrow the Future, Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
            <span>Community Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
