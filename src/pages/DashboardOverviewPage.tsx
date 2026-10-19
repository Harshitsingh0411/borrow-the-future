import React from 'react';
import { useApp } from '../context/AppContext';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { StatCard } from '../components/common/StatCard';
import { Button } from '../components/common/Button';
import { ItemCard } from '../components/marketplace/ItemCard';
import { 
  Package, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  PlusCircle, 
  Calendar, 
  CheckCircle2, 
  ArrowRight,
  Heart,
  AlertCircle
} from 'lucide-react';

export const DashboardOverviewPage: React.FC = () => {
  const { 
    currentUser, 
    activeRole, 
    bookings, 
    items, 
    navigate, 
    savedItemIds 
  } = useApp();

  const isOwner = activeRole === 'lender';

  // Owner specific metrics
  const ownerListings = items.filter((i) => i.owner.id === currentUser.id || i.owner.name === currentUser.name);
  const pendingRequests = bookings.filter((b) => b.status === 'pending');
  const upcomingReservations = bookings.filter((b) => b.status === 'confirmed' || (b.status as any) === 'upcoming');

  // Borrower specific metrics
  const borrowerBookings = bookings.filter((b) => b.borrowerId === currentUser.id || b.borrowerName === currentUser.name);
  const savedItems = items.filter((i) => savedItemIds.includes(i.id));

  return (
    <DashboardLayout
      title={isOwner ? "Owner Command Center" : "Borrower Workspace"}
      subtitle={
        isOwner
          ? "Manage your item availability, review booking requests, and track peer rental earnings."
          : "Track your active reservations, upcoming pickups, and saved community items."
      }
      action={
        isOwner ? (
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/dashboard/listings?new=true')}
            leftIcon={<PlusCircle className="w-4 h-4" />}
          >
            Add New Listing
          </Button>
        ) : (
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/explore')}
          >
            Browse Available Gear
          </Button>
        )
      }
    >
      {/* Sample data indicator disclaimer */}
      <div className="p-3 bg-stone-100 rounded-xl text-xs text-stone-600 flex items-center justify-between border border-stone-200">
        <span className="flex items-center gap-2">
          <span className="font-semibold text-stone-800">Simulated Metrics:</span>
          Values reflect local frontend state and mock data records.
        </span>
        <span className="text-[11px] text-stone-400">Ready for FastAPI backend</span>
      </div>

      {/* KPI Cards Row */}
      {isOwner ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Active Listings"
            value={ownerListings.length}
            subtitle="Equipment published"
            icon={<Package className="w-4 h-4" />}
          />
          <StatCard
            label="Pending Inquiries"
            value={pendingRequests.length}
            subtitle="Requires your response"
            trend={{ value: `${pendingRequests.length} new`, isPositive: true }}
            icon={<Clock className="w-4 h-4" />}
          />
          <StatCard
            label="Total Peer Earnings"
            value={`$${currentUser.earningsToDate}`}
            subtitle="Stripe payout balance"
            icon={<DollarSign className="w-4 h-4" />}
          />
          <StatCard
            label="Community Rating"
            value={`${currentUser.rating}`}
            subtitle={`${currentUser.reviewsCount} reviews`}
            icon={<TrendingUp className="w-4 h-4" />}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Active / Upcoming"
            value={borrowerBookings.length}
            subtitle="Reserved items"
            icon={<Calendar className="w-4 h-4" />}
          />
          <StatCard
            label="Lifetime Saved"
            value={`$${currentUser.totalSaved}`}
            subtitle="Vs purchasing new gear"
            icon={<DollarSign className="w-4 h-4" />}
          />
          <StatCard
            label="Saved Items"
            value={savedItemIds.length}
            subtitle="On your wishlist"
            icon={<Heart className="w-4 h-4" />}
          />
          <StatCard
            label="Identity Status"
            value="Verified"
            subtitle="Driver's License on file"
            icon={<CheckCircle2 className="w-4 h-4 text-emerald-700" />}
          />
        </div>
      )}

      {/* Primary Section: Pending Actions / Bookings */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div>
            <h3 className="font-bold text-base text-stone-900">
              {isOwner ? "Recent Booking Requests" : "Your Reservations"}
            </h3>
            <p className="text-xs text-stone-500">
              {isOwner
                ? "Manage upcoming handovers and approve neighborhood borrowing requests."
                : "Scheduled pickups, active rentals, and return checklists."}
            </p>
          </div>
          <button
            onClick={() => navigate('/dashboard/bookings')}
            className="text-xs font-semibold text-[#143628] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View all</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {bookings.length === 0 ? (
          <p className="text-xs text-stone-500 py-6 text-center">No active requests logged.</p>
        ) : (
          <div className="space-y-3">
            {bookings.slice(0, 3).map((bk) => (
              <div
                key={bk.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-stone-50 rounded-xl border border-stone-200/90 gap-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={bk.itemImage}
                    alt={bk.itemTitle}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-lg object-cover border border-stone-200"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-stone-900 line-clamp-1">{bk.itemTitle}</h4>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {bk.startDate} to {bk.endDate} ({bk.totalDays} {bk.totalDays === 1 ? 'day' : 'days'}) · {bk.borrowerName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-200">
                  <div className="text-right">
                    <span className="text-xs text-stone-500 block">Total</span>
                    <span className="text-sm font-bold text-stone-900 tabular-nums">${bk.totalAmount}</span>
                  </div>

                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-md uppercase tracking-wider ${
                      bk.status === 'confirmed' || (bk.status as any) === 'upcoming'
                        ? 'bg-emerald-100 text-emerald-800'
                        : bk.status === 'pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-stone-200 text-stone-700'
                    }`}
                  >
                    {bk.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Secondary Section: Saved Items or Owner Listings Quick List */}
      {!isOwner && savedItems.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-stone-900">Items You've Saved</h3>
            <button
              onClick={() => navigate('/explore')}
              className="text-xs font-semibold text-[#143628] hover:underline cursor-pointer"
            >
              Browse more items →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedItems.slice(0, 3).map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {isOwner && (
        <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-stone-900">Your Listed Items</h3>
              <p className="text-xs text-stone-500">Quick status check on your active listings.</p>
            </div>
            <button
              onClick={() => navigate('/dashboard/listings')}
              className="text-xs font-semibold text-[#143628] hover:underline cursor-pointer"
            >
              Manage all listings ({ownerListings.length}) →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ownerListings.slice(0, 3).map((item) => (
              <div key={item.id} className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-3">
                <img
                  src={item.images[0]}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg object-cover border border-stone-200"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-stone-900 truncate">{item.title}</p>
                  <p className="text-[11px] text-stone-500 mt-0.5">${item.dailyPrice}/day · {item.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
