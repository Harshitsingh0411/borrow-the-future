import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { 
  ShieldCheck, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  ArrowRight,
  Calculator,
  Lock,
  HeartHandshake
} from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
  category: 'general' | 'borrowing' | 'lending' | 'safety';
}

export const HowItWorksPage: React.FC = () => {
  const { navigate } = useApp();
  const [activeTab, setActiveTab] = useState<'borrowing' | 'lending'>('borrowing');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Interactive cost calculator state
  const [calcItemType, setCalcItemType] = useState<'camera' | 'projector' | 'tent' | 'drill'>('camera');
  const [calcDays, setCalcDays] = useState(3);

  const calcPricing = {
    camera: { name: 'Sony A7 IV + Lens', buyCost: 3400, borrowDaily: 48 },
    projector: { name: '4K Cinema Projector', buyCost: 1800, borrowDaily: 32 },
    tent: { name: '4-Person Alpine Tent', buyCost: 1200, borrowDaily: 28 },
    drill: { name: 'Brushless Drill Combo', buyCost: 450, borrowDaily: 19 },
  };

  const currentCalc = calcPricing[calcItemType];
  const borrowTotal = currentCalc.borrowDaily * calcDays + Math.round(currentCalc.borrowDaily * calcDays * 0.12);
  const moneySaved = currentCalc.buyCost - borrowTotal;

  const faqs: FaqItem[] = [
    {
      question: "What is the $2,500 Community Guarantee?",
      answer: "Every approved transaction on Borrow the Future is automatically covered by our $2,500 Guarantee. If an item is accidentally damaged or not returned, our resolution team reimburses repair costs or the verified market replacement value up to $2,500.",
      category: 'safety'
    },
    {
      question: "How does identity verification work?",
      answer: "Both borrowers and lenders verify their identity with a government-issued photo ID (driver's license or passport) and phone number prior to their first reservation. This ensures everyone in our neighborhood circles is an authenticated local resident.",
      category: 'safety'
    },
    {
      question: "How and when do security deposits work?",
      answer: "When a borrower requests an item, a temporary authorization hold is placed on their payment card for the security deposit. The funds are held in escrow and released back to the borrower immediately after the owner confirms the return inspection.",
      category: 'borrowing'
    },
    {
      question: "How do lenders receive payouts?",
      answer: "Lenders link their bank account via Stripe Connect. Rental earnings (minus our 12% platform fee which funds insurance and ID verification) are automatically transferred 24 hours after a successful handover.",
      category: 'lending'
    },
    {
      question: "What if I need to cancel or change my booking dates?",
      answer: "Borrowers can cancel for a 100% refund up to 24 hours before the scheduled handover. Within 24 hours, owners receive a 50% cancellation payout to compensate for holding the gear reserved.",
      category: 'borrowing'
    },
    {
      question: "Where do handovers take place?",
      answer: "Owners choose an accessible, safe public location near their residence (e.g. coffee shop, community center, or their porch). Both parties complete a brief checklist and take 2-3 timestamped condition photos inside the web app.",
      category: 'general'
    }
  ];

  return (
    <div className="space-y-16 py-8 pb-20">
      
      {/* 1. Header */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <span className="text-xs font-semibold text-[#143628] bg-[#E8EFE9] px-3 py-1 rounded-md">
          Simple, Transparent & Community-First
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-stone-900 leading-tight">
          How Borrow the Future Works
        </h1>
        <p className="text-base sm:text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
          Everything you need to know about accessing top-tier equipment or earning passive income from items sitting in your storage.
        </p>

        {/* Tab switch */}
        <div className="pt-4 flex justify-center">
          <div className="p-1.5 bg-stone-200/70 rounded-xl inline-flex items-center gap-1 text-sm font-semibold">
            <button
              onClick={() => setActiveTab('borrowing')}
              className={`px-6 py-2 rounded-lg transition-colors cursor-pointer ${
                activeTab === 'borrowing'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              For Borrowers
            </button>
            <button
              onClick={() => setActiveTab('lending')}
              className={`px-6 py-2 rounded-lg transition-colors cursor-pointer ${
                activeTab === 'lending'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              For Item Owners
            </button>
          </div>
        </div>
      </section>

      {/* 2. Step by Step Flow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {activeTab === 'borrowing' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8EFE9] text-[#143628] font-bold text-base flex items-center justify-center">
                1
              </div>
              <h3 className="text-lg font-bold text-stone-900">Explore & Book</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Browse verified local equipment with transparent daily and weekly rates. Select your project dates and review replacement values and deposits upfront.
              </p>
              <ul className="text-xs text-stone-500 space-y-1.5 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>No membership fees required</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Verified equipment condition</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8EFE9] text-[#143628] font-bold text-base flex items-center justify-center">
                2
              </div>
              <h3 className="text-lg font-bold text-stone-900">Coordinate Handover</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Meet the owner at the designated pickup location. Complete a simple 2-minute digital check-in to confirm included accessories and clean working order.
              </p>
              <ul className="text-xs text-stone-500 space-y-1.5 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Timestamped photo check-in</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Secure in-app messaging</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8EFE9] text-[#143628] font-bold text-base flex items-center justify-center">
                3
              </div>
              <h3 className="text-lg font-bold text-stone-900">Return & Release</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Bring the equipment back on the agreed return date. Once the owner confirms return in the same condition, your security deposit hold is released immediately.
              </p>
              <ul className="text-xs text-stone-500 space-y-1.5 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Instant deposit release</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Build your peer reputation score</span>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#143628] text-white font-bold text-base flex items-center justify-center">
                1
              </div>
              <h3 className="text-lg font-bold text-stone-900">List in 3 Minutes</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Snap photos of your gear, set your daily price and rules, and declare your replacement value. You decide who borrows and on what dates.
              </p>
              <ul className="text-xs text-stone-500 space-y-1.5 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>100% free to list</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Full control over your calendar</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#143628] text-white font-bold text-base flex items-center justify-center">
                2
              </div>
              <h3 className="text-lg font-bold text-stone-900">Approve & Meet</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Review incoming requests from ID-verified members with user ratings and past borrowing histories. Accept only requests you feel comfortable with.
              </p>
              <ul className="text-xs text-stone-500 space-y-1.5 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Pre-screened verified borrowers</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Deposit escrow confirmed before pickup</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#143628] text-white font-bold text-base flex items-center justify-center">
                3
              </div>
              <h3 className="text-lg font-bold text-stone-900">Get Paid Automatically</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Payouts are deposited directly to your linked bank account. In the rare case of damage, our $2,500 Owner Guarantee handles repair or replacement.
              </p>
              <ul className="text-xs text-stone-500 space-y-1.5 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>$2,500 damage guarantee</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Automated direct deposit</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* 3. Interactive Borrow vs. Buy Cost Comparison */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-stone-200 rounded-3xl p-8 sm:p-10 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#143628] uppercase tracking-wider mb-2">
            <Calculator className="w-4 h-4" />
            <span>Interactive Savings Calculator</span>
          </div>
          <h2 className="text-2xl font-bold text-stone-900 mb-6">
            Compare borrowing vs. buying for your next project
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Controls */}
            <div className="md:col-span-6 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                  Select Item Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['camera', 'projector', 'tent', 'drill'] as const).map((key) => (
                    <button
                      key={key}
                      onClick={() => setCalcItemType(key)}
                      className={`p-2.5 rounded-lg text-xs font-medium border text-left transition-colors cursor-pointer ${
                        calcItemType === key
                          ? 'border-[#143628] bg-[#E8EFE9] text-[#143628] font-bold'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      {calcPricing[key].name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                  <span>Rental Duration</span>
                  <span className="text-stone-900 tabular-nums">{calcDays} {calcDays === 1 ? 'day' : 'days'}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={14}
                  value={calcDays}
                  onChange={(e) => setCalcDays(Number(e.target.value))}
                  className="w-full accent-[#143628] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-stone-400 tabular-nums mt-1">
                  <span>1 day</span>
                  <span>7 days</span>
                  <span>14 days</span>
                </div>
              </div>
            </div>

            {/* Results card */}
            <div className="md:col-span-6 bg-stone-50 border border-stone-200 rounded-2xl p-6 space-y-4">
              <div className="flex justify-between items-center text-xs text-stone-600 pb-3 border-b border-stone-200">
                <span>Retail purchase cost:</span>
                <span className="font-semibold text-stone-900 tabular-nums line-through">${currentCalc.buyCost}</span>
              </div>

              <div className="flex justify-between items-center text-xs text-stone-600 pb-3 border-b border-stone-200">
                <span>Borrow cost ({calcDays} days incl. fee):</span>
                <span className="font-semibold text-stone-900 tabular-nums">${borrowTotal}</span>
              </div>

              <div className="pt-1">
                <span className="text-xs text-stone-500 uppercase tracking-wider block">Estimated Money Saved</span>
                <div className="text-3xl font-extrabold text-emerald-800 tabular-nums mt-0.5">
                  ${moneySaved}
                </div>
                <p className="text-xs text-stone-500 mt-1">
                  Plus zero maintenance, zero storage overhead, and no depreciating asset on your shelf.
                </p>
              </div>

              <Button
                variant="primary"
                size="md"
                fullWidth
                onClick={() => navigate('/explore')}
              >
                Find Items to Borrow Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-stone-500">
            Clear answers to common questions about deposits, insurance, and cancellations.
          </p>
        </div>

        <div className="space-y-3 pt-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-stone-200 rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm font-semibold text-stone-900 hover:text-[#143628] transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-stone-600 leading-relaxed border-t border-stone-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
