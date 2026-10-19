import React, { useState } from 'react';
import { Item } from '../../types';
import { PriceDisplay } from '../common/PriceDisplay';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { Calendar, ShieldCheck, CheckCircle2, Info, AlertTriangle } from 'lucide-react';

interface BookingPanelProps {
  item: Item;
}

export const BookingPanel: React.FC<BookingPanelProps> = ({ item }) => {
  const { createBooking, currentUser, navigate } = useApp();

  // Tomorrow as default start, +2 days as default end
  const today = new Date();
  const defaultStart = new Date(today);
  defaultStart.setDate(today.getDate() + 1);
  const defaultEnd = new Date(today);
  defaultEnd.setDate(today.getDate() + 3);

  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(formatDate(defaultStart));
  const [endDate, setEndDate] = useState(formatDate(defaultEnd));
  const [notes, setNotes] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [createdBookingId, setCreatedBookingId] = useState<string | null>(null);

  // Calculate days & fees
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.max(0, end.getTime() - start.getTime());
  const days = Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24)));

  const subtotal = item.dailyPrice * days;
  const weeklyDiscount = days >= 7 && item.weeklyDiscountPct ? Math.round(subtotal * (item.weeklyDiscountPct / 100)) : 0;
  const discountedSubtotal = subtotal - weeklyDiscount;
  const serviceFee = Math.round(discountedSubtotal * 0.12);
  const deposit = item.securityDeposit || 50;
  const totalAmount = discountedSubtotal + serviceFee + deposit;

  const handleOpenBooking = () => {
    setIsConfirmed(false);
    setIsModalOpen(true);
  };

  const handleConfirmBooking = () => {
    const bookingId = createBooking({
      itemId: item.id,
      itemTitle: item.title,
      itemImage: item.images[0] || '',
      itemCategory: item.categoryLabel,
      dailyPrice: item.dailyPrice,
      startDate,
      endDate,
      totalDays: days,
      subtotal: discountedSubtotal,
      serviceFee,
      deposit,
      totalAmount,
      borrowerId: currentUser.id,
      borrowerName: currentUser.name,
      borrowerAvatar: currentUser.avatar,
      ownerId: item.owner.id,
      ownerName: item.owner.name,
      pickupLocation: `${item.location.neighborhood}, ${item.location.city}`,
      notes,
    });

    setCreatedBookingId(bookingId);
    setIsConfirmed(true);
  };

  return (
    <>
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm sticky top-24">
        {/* Header price */}
        <div className="flex items-baseline justify-between pb-4 border-b border-stone-100 mb-5">
          <div>
            <PriceDisplay amount={item.dailyPrice} period="day" size="xl" />
            <p className="text-xs text-stone-500 mt-0.5">Replacement value: ${item.replacementValue}</p>
          </div>
          <span className="text-xs font-semibold text-emerald-800 bg-[#E8EFE9] px-2.5 py-1 rounded-md">
            {item.status}
          </span>
        </div>

        {/* Date Selector */}
        <div className="space-y-3 mb-5">
          <div className="grid grid-cols-2 gap-2 p-2 bg-stone-50 rounded-xl border border-stone-200">
            <div>
              <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">
                Pickup Date
              </label>
              <input
                type="date"
                value={startDate}
                min={formatDate(today)}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full text-xs font-medium text-stone-900 bg-transparent focus:outline-none cursor-pointer"
              />
            </div>
            <div className="border-l border-stone-200 pl-2">
              <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">
                Return Date
              </label>
              <input
                type="date"
                value={endDate}
                min={startDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full text-xs font-medium text-stone-900 bg-transparent focus:outline-none cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-stone-500 px-1">
            <span>Rental duration: <strong className="text-stone-800 tabular-nums">{days} {days === 1 ? 'day' : 'days'}</strong></span>
            {days >= 7 && item.weeklyDiscountPct && (
              <span className="text-emerald-700 font-medium">Applied {item.weeklyDiscountPct}% weekly rate</span>
            )}
          </div>
        </div>

        {/* Pricing breakdown */}
        <div className="space-y-2.5 py-4 border-t border-b border-stone-100 text-sm mb-5">
          <div className="flex justify-between text-stone-600">
            <span>${item.dailyPrice} x {days} {days === 1 ? 'day' : 'days'}</span>
            <span className="tabular-nums font-medium text-stone-900">${subtotal}</span>
          </div>

          {weeklyDiscount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <span>Weekly duration discount</span>
              <span className="tabular-nums font-medium">-${weeklyDiscount}</span>
            </div>
          )}

          <div className="flex justify-between text-stone-600">
            <span className="flex items-center gap-1">
              Community Service Fee (12%)
              <Info className="w-3.5 h-3.5 text-stone-400" />
            </span>
            <span className="tabular-nums font-medium text-stone-900">${serviceFee}</span>
          </div>

          <div className="flex justify-between text-stone-600">
            <span className="flex items-center gap-1">
              Refundable Security Deposit
              <Info className="w-3.5 h-3.5 text-stone-400" />
            </span>
            <span className="tabular-nums font-medium text-stone-900">${deposit}</span>
          </div>

          <div className="pt-2 border-t border-stone-100 flex justify-between font-bold text-base text-stone-900">
            <span>Estimated Total</span>
            <span className="tabular-nums text-[#143628]">${totalAmount}</span>
          </div>
        </div>

        {/* CTA Button */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleOpenBooking}
          disabled={item.status !== 'Available'}
        >
          {item.status === 'Available' ? 'Request to Borrow' : 'Currently Unavailable'}
        </Button>

        {/* Notice of Demo flow */}
        <div className="mt-4 p-3 bg-stone-50 rounded-lg border border-stone-200/80 text-xs text-stone-500 space-y-1">
          <div className="flex items-center gap-1.5 font-medium text-stone-700">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Interactive Demo Reservation</span>
          </div>
          <p className="leading-relaxed">
            No charge is processed today. Submitting sends a demo booking request to {item.owner.name} in your dashboard.
          </p>
        </div>
      </div>

      {/* Booking Modal / Dialog */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={isConfirmed ? "Request Submitted!" : "Confirm Borrowing Request"}
        maxWidth="md"
      >
        {!isConfirmed ? (
          <div className="space-y-4">
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-3">
              <img
                src={item.images[0]}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-lg object-cover border border-stone-200"
              />
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-stone-900 truncate">{item.title}</h4>
                <p className="text-xs text-stone-500">{item.location.neighborhood} · {days} days</p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-stone-600 bg-stone-50/60 p-3 rounded-lg border border-stone-100">
              <div className="flex justify-between">
                <span>Pickup:</span>
                <strong className="text-stone-800">{startDate} (Flexible)</strong>
              </div>
              <div className="flex justify-between">
                <span>Return:</span>
                <strong className="text-stone-800">{endDate}</strong>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-1.5 font-medium">
                <span>Total Demo Amount:</span>
                <strong className="text-[#143628] text-sm tabular-nums">${totalAmount}</strong>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                Note for owner (Optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Briefly describe what you'll use the item for and your preferred pickup time..."
                rows={3}
                className="w-full text-xs p-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#143628]"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleConfirmBooking}>
                Submit Request
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-stone-900">Your request has been logged!</h4>
              <p className="text-xs text-stone-500 max-w-sm mx-auto mt-1 leading-relaxed">
                Reservation <span className="font-mono font-medium">{createdBookingId}</span> is now visible in your Dashboard under reservations.
              </p>
            </div>

            <div className="p-3 bg-stone-50 rounded-lg text-xs text-stone-600 text-left border border-stone-200 space-y-1">
              <p className="font-semibold text-stone-800">What happens next?</p>
              <p>1. The item owner receives an email and in-app alert.</p>
              <p>2. Once accepted, you coordinate exact meeting location & verification.</p>
              <p>3. You can manage or cancel anytime before handover.</p>
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsModalOpen(false)}
              >
                Keep Browsing
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setIsModalOpen(false);
                  navigate('/dashboard/bookings');
                }}
              >
                View in Dashboard
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};
