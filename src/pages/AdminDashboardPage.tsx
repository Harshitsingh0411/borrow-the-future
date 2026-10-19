import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/common/StatCard';
import { Button } from '../components/common/Button';
import { 
  ShieldCheck, 
  Users, 
  Package, 
  CalendarClock, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowLeft,
  XCircle,
  Eye,
  SlidersHorizontal,
  Info
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { items, bookings, disputes, resolveDispute, dismissDispute, navigate, showToast } = useApp();
  const [selectedDisputeTab, setSelectedDisputeTab] = useState<'all' | 'open' | 'investigating' | 'resolved'>('all');

  const filteredDisputes = disputes.filter((d) => {
    if (selectedDisputeTab === 'all') return true;
    return d.status === selectedDisputeTab;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={() => navigate('/dashboard')}
              className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Member Dashboard</span>
            </button>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900 flex items-center gap-2.5">
            <ShieldCheck className="w-7 h-7 text-[#143628]" />
            <span>Platform Administration & Trust Console</span>
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Platform-wide governance, dispute resolution queue, and equipment listing moderation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 rounded-md text-stone-600">
            San Francisco Cluster
          </span>
        </div>
      </div>

      {/* Simulated Sample Data Banner */}
      <div className="p-3 bg-amber-50 border border-amber-200/80 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong>Administrative Sandbox Environment</strong>
          <p className="text-amber-800 mt-0.5">
            Simulated platform metrics and mock dispute tickets. Moderation actions update local UI state immediately.
          </p>
        </div>
      </div>

      {/* Platform Summary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Registered Users"
          value="1,248"
          subtitle="96% ID Verified"
          trend={{ value: "+14% this month", isPositive: true }}
          icon={<Users className="w-4 h-4" />}
        />
        <StatCard
          label="Active Marketplace Listings"
          value={items.length}
          subtitle="Across 6 categories"
          trend={{ value: "+8 new today", isPositive: true }}
          icon={<Package className="w-4 h-4" />}
        />
        <StatCard
          label="Monthly Rental GMV"
          value="$28,450"
          subtitle="Avg order value: $94"
          trend={{ value: "+22% QoQ", isPositive: true }}
          icon={<CalendarClock className="w-4 h-4" />}
        />
        <StatCard
          label="Active Disputes & Flags"
          value={disputes.filter((d) => d.status !== 'resolved').length}
          subtitle="Requiring staff review"
          trend={{ value: "Low severity", isPositive: false }}
          icon={<AlertTriangle className="w-4 h-4" />}
        />
      </div>

      {/* Trust & Dispute Resolution Queue */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-100">
          <div>
            <h3 className="font-bold text-base text-stone-900">Incident & Dispute Resolution Queue</h3>
            <p className="text-xs text-stone-500">Security deposit claims and item condition discrepancies.</p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg text-xs font-medium">
            {(
              [
                { id: 'all', label: 'All Incidents' },
                { id: 'open', label: 'Open' },
                { id: 'investigating', label: 'Investigating' },
                { id: 'resolved', label: 'Resolved' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedDisputeTab(tab.id)}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedDisputeTab === tab.id
                    ? 'bg-white text-stone-900 shadow-xs font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredDisputes.length === 0 ? (
          <p className="text-xs text-stone-500 py-6 text-center">No dispute tickets in this view.</p>
        ) : (
          <div className="space-y-3">
            {filteredDisputes.map((dsp) => (
              <div
                key={dsp.id}
                className="p-5 bg-stone-50 border border-stone-200/90 rounded-xl space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-stone-900">{dsp.id}</span>
                    <span className="text-stone-300">·</span>
                    <span className="text-xs font-semibold text-stone-800">{dsp.itemTitle}</span>
                    <span className="text-stone-300">·</span>
                    <span className="text-xs text-stone-500">Booking {dsp.bookingId}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        dsp.status === 'open'
                          ? 'bg-amber-100 text-amber-800'
                          : dsp.status === 'investigating'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {dsp.status}
                    </span>
                    <span className="text-xs text-stone-400">{dsp.createdAt}</span>
                  </div>
                </div>

                <div className="text-xs text-stone-600 space-y-1">
                  <p>
                    <strong className="text-stone-800">Claim:</strong> {dsp.reason} (reported by {dsp.reporterName} as {dsp.reporterRole})
                  </p>
                  <p className="text-stone-500 leading-relaxed bg-white p-3 rounded-lg border border-stone-200/60">
                    "{dsp.description}"
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-200/70 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-[11px] text-stone-500">
                    Accused: <strong className="text-stone-800">{dsp.accusedName}</strong> · Priority: <strong className="uppercase">{dsp.priority}</strong>
                  </div>

                  <div className="flex items-center gap-2">
                    {dsp.status !== 'resolved' ? (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => dismissDispute(dsp.id)}
                        >
                          Dismiss Flag
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => resolveDispute(dsp.id)}
                          leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                        >
                          Resolve & Release Escrow
                        </Button>
                      </>
                    ) : (
                      <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        Dispute closed
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Moderation Inventory Table */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div>
            <h3 className="font-bold text-base text-stone-900">Equipment Listing Moderation</h3>
            <p className="text-xs text-stone-500">Audit listings for safety guidelines and fair valuation.</p>
          </div>
          <span className="text-xs text-stone-400">{items.length} items cataloged</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-stone-100 text-stone-500 uppercase tracking-wider">
                <th className="pb-3 font-semibold">Item & Category</th>
                <th className="pb-3 font-semibold">Owner</th>
                <th className="pb-3 font-semibold tabular-nums">Daily Price</th>
                <th className="pb-3 font-semibold tabular-nums">Insured Value</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-stone-50/60">
                  <td className="py-3 font-medium text-stone-900 flex items-center gap-2">
                    <img
                      src={item.images[0]}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded object-cover border border-stone-200 shrink-0"
                    />
                    <div className="truncate max-w-[240px]">
                      <span className="block truncate">{item.title}</span>
                      <span className="text-[11px] text-stone-400">{item.categoryLabel}</span>
                    </div>
                  </td>
                  <td className="py-3 text-stone-600">{item.owner.name}</td>
                  <td className="py-3 font-semibold tabular-nums text-stone-900">${item.dailyPrice}</td>
                  <td className="py-3 tabular-nums text-stone-600">${item.replacementValue}</td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-medium">
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => navigate(`/item/${item.id}`)}
                      className="text-[#143628] font-bold hover:underline cursor-pointer"
                    >
                      Audit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
