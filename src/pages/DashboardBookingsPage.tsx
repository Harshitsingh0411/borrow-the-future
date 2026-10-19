import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Button } from '../components/common/Button';
import { BookingStatus } from '../types';
import { 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  FileCheck, 
  ShieldCheck,
  User,
  AlertCircle
} from 'lucide-react';

export const DashboardBookingsPage: React.FC = () => {
  const { bookings, updateBookingStatus, navigate } = useApp();
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'upcoming' | 'completed' | 'cancelled'>('all');

  const filteredBookings = bookings.filter((b) => {
    if (filterStatus === 'all') return true;
    if (filterStatus === 'upcoming') return b.status === 'confirmed' || (b.status as any) === 'upcoming' || b.status === 'active';
    return b.status === filterStatus;
  });

  return (
    <DashboardLayout
      title="Reservations & Handovers"
      subtitle="Review pending requests, confirm equipment handovers, and verify returns."
    >
      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl overflow-x-auto">
        {(
          [
            { id: 'all', label: 'All Reservations' },
            { id: 'pending', label: 'Pending Approval' },
            { id: 'upcoming', label: 'Active & Upcoming' },
            { id: 'completed', label: 'Completed' },
            { id: 'cancelled', label: 'Cancelled' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterStatus(tab.id)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
              filterStatus === tab.id
                ? 'bg-white text-stone-900 shadow-xs font-semibold'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="bg-white border border-dashed border-stone-200 rounded-2xl p-12 text-center space-y-3">
            <Clock className="w-8 h-8 text-stone-300 mx-auto" />
            <h3 className="text-sm font-semibold text-stone-800">No reservations in this status</h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              Requests submitted through the marketplace detail page will appear here instantly.
            </p>
            <Button variant="outline" size="sm" onClick={() => navigate('/explore')}>
              Explore Marketplace
            </Button>
          </div>
        ) : (
          filteredBookings.map((b) => (
            <div
              key={b.id}
              className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-4 transition-all"
            >
              {/* Header row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-100">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-stone-900">{b.id}</span>
                  <span className="text-stone-300">·</span>
                  <span className="text-xs text-stone-500">Requested {b.createdAt}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                      b.status === 'confirmed' || (b.status as any) === 'upcoming'
                        ? 'bg-emerald-100 text-emerald-800'
                        : b.status === 'pending'
                        ? 'bg-amber-100 text-amber-800'
                        : b.status === 'completed'
                        ? 'bg-stone-100 text-stone-700'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
              </div>

              {/* Main content split */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Item + image */}
                <div className="md:col-span-6 flex items-start gap-4">
                  <img
                    src={b.itemImage}
                    alt={b.itemTitle}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover border border-stone-200 shrink-0"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">{b.itemTitle}</h4>
                    <div className="flex items-center gap-2 text-xs text-stone-500 mt-1">
                      <Calendar className="w-3.5 h-3.5 text-stone-400" />
                      <span>
                        {b.startDate} to {b.endDate} ({b.totalDays} {b.totalDays === 1 ? 'day' : 'days'})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-stone-500 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" />
                      <span>{b.pickupLocation}</span>
                    </div>
                  </div>
                </div>

                {/* Parties */}
                <div className="md:col-span-3 text-xs text-stone-600 space-y-1">
                  <div>
                    <span className="text-stone-400 block text-[11px] uppercase tracking-wider">Borrower</span>
                    <span className="font-semibold text-stone-800">{b.borrowerName}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[11px] uppercase tracking-wider">Lender</span>
                    <span className="font-semibold text-stone-800">{b.ownerName}</span>
                  </div>
                </div>

                {/* Financials & Payout */}
                <div className="md:col-span-3 text-right space-y-0.5">
                  <span className="text-xs text-stone-500 block">Total Rental Value</span>
                  <span className="text-lg font-bold text-stone-900 tabular-nums">${b.totalAmount}</span>
                  <p className="text-[11px] text-stone-400">
                    Includes ${b.deposit} deposit escrow
                  </p>
                </div>
              </div>

              {/* Borrower Notes */}
              {b.notes && (
                <div className="p-3 bg-stone-50 rounded-xl text-xs text-stone-600 border border-stone-200/80">
                  <span className="font-semibold text-stone-800 block mb-0.5">Borrower Request Note:</span>
                  {b.notes}
                </div>
              )}

              {/* Actions footer */}
              <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>Backed by $2,500 Community Guarantee</span>
                </div>

                <div className="flex items-center gap-2">
                  {b.status === 'pending' && (
                    <>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => updateBookingStatus(b.id, 'cancelled')}
                      >
                        Decline
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => updateBookingStatus(b.id, 'confirmed')}
                        leftIcon={<CheckCircle2 className="w-4 h-4" />}
                      >
                        Accept Request
                      </Button>
                    </>
                  )}

                  {(b.status === 'confirmed' || (b.status as any) === 'upcoming') && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => updateBookingStatus(b.id, 'completed')}
                      leftIcon={<FileCheck className="w-4 h-4" />}
                    >
                      Confirm Return & Release Deposit
                    </Button>
                  )}

                  {b.status === 'completed' && (
                    <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Deposit released successfully
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
};
