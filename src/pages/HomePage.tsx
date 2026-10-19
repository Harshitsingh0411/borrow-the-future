import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchBar } from '../components/marketplace/SearchBar';
import { CategoryCard } from '../components/marketplace/CategoryCard';
import { ItemCard } from '../components/marketplace/ItemCard';
import { Button } from '../components/common/Button';
import { CATEGORIES } from '../data/mockData';
import { 
  ShieldCheck, 
  Leaf, 
  Sparkles, 
  DollarSign, 
  CheckCircle2, 
  ArrowRight,
  HelpCircle,
  Clock,
  Lock,
  ChevronRight
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { items, navigate } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'electronics' | 'outdoor' | 'tools'>('all');

  const filteredFeatured = items.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  }).slice(0, 6);

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      
      {/* 1. Hero Section */}
      <section className="relative pt-6 sm:pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#143628] bg-[#E8EFE9] px-3 py-1 rounded-md">
                <span>Access anything</span>
                <span className="text-stone-400">·</span>
                <span>Own less</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-stone-900 leading-[1.1] text-balance">
                Why buy it when you can borrow it?
              </h1>

              <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
                Borrow high-end cameras, outdoor gear, projectors and workshop tools directly from trusted neighbors in your community. Save money, reduce clutter, and put underused goods to work.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigate('/explore')}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Find Something to Borrow
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/dashboard/listings?new=true')}
                >
                  List an Item
                </Button>
              </div>

              {/* Trust markers adjacent to claim */}
              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-stone-500 border-t border-stone-200/80">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>$2,500 Community Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-700" />
                  <span>Verified Identity Escrow</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-700" />
                  <span>Flexible Daily & Weekly Rates</span>
                </div>
              </div>

            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-stone-200 shadow-xl bg-stone-100 aspect-[4/3] lg:aspect-square">
                <img
                  src="/src/assets/images/hero_borrow_marketplace_1792440240460.jpg"
                  alt="Quality gear available for neighborhood borrowing"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-white p-3 backdrop-blur-md bg-stone-900/50 rounded-xl border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold">San Francisco Neighborhood Circle</p>
                    <p className="text-[11px] text-stone-300">Over 240 verified tools and creator equipment</p>
                  </div>
                  <button
                    onClick={() => navigate('/explore')}
                    className="text-xs font-medium bg-white text-stone-900 px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer"
                  >
                    Browse
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Prominent Search Bar */}
          <div className="mt-10 lg:mt-12">
            <SearchBar />
          </div>

        </div>
      </section>

      {/* 2. Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-stone-900">
              Popular Categories
            </h2>
            <p className="text-sm text-stone-500 mt-1">
              Explore equipment frequently borrowed by creators, campers, and builders.
            </p>
          </div>
          <button
            onClick={() => navigate('/explore')}
            className="text-xs font-semibold text-[#143628] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View all</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* 3. Featured Items Near You */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-stone-900">
              Featured Items Near You
            </h2>
            <p className="text-sm text-stone-500 mt-1">
              High-quality items available for pickup today in the San Francisco Bay Area.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg self-start sm:self-auto">
            {(
              [
                { id: 'all', label: 'All Items' },
                { id: 'electronics', label: 'Tech' },
                { id: 'outdoor', label: 'Outdoor' },
                { id: 'tools', label: 'Tools' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-stone-900 shadow-xs font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeatured.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('/explore')}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Explore Complete Inventory ({items.length} items)
          </Button>
        </div>
      </section>

      {/* 4. How Borrowing Works (3 Simple Steps) */}
      <section className="bg-white border-y border-stone-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold text-[#143628] uppercase tracking-wider block mb-2">
              Simple & Reliable
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-stone-900">
              How borrowing works in 3 steps
            </h2>
            <p className="text-sm text-stone-500 mt-2">
              Borrow with confidence through transparent terms and clear handover checkpoints.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Step 1 */}
            <div className="bg-[#FBFBFA] border border-stone-200/90 rounded-2xl p-6 relative">
              <div className="w-8 h-8 rounded-full bg-[#143628] text-white font-bold text-xs flex items-center justify-center mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-stone-900 mb-2">Find & Request</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Search nearby listings, select your requested dates, and review the transparent daily rate and deposit terms. Send your request with one click.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-[#FBFBFA] border border-stone-200/90 rounded-2xl p-6 relative">
              <div className="w-8 h-8 rounded-full bg-[#143628] text-white font-bold text-xs flex items-center justify-center mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-stone-900 mb-2">Collect & Inspect</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Meet your neighbor at their indicated pickup location. Quick 2-minute visual inspection and digital checklist ensure mutual peace of mind.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-[#FBFBFA] border border-stone-200/90 rounded-2xl p-6 relative">
              <div className="w-8 h-8 rounded-full bg-[#143628] text-white font-bold text-xs flex items-center justify-center mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-stone-900 mb-2">Enjoy & Return</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Use the equipment for your project, shoot, or trip. Return cleanly on the agreed date, leave feedback, and your security deposit is released instantly.
              </p>
            </div>

          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() => navigate('/how-it-works')}
              className="text-xs font-semibold text-[#143628] hover:underline cursor-pointer"
            >
              Read complete borrowing guidelines and FAQ →
            </button>
          </div>

        </div>
      </section>

      {/* 5. Lender Section: Earn from your underused items */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#143628] text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-white/10 px-3 py-1 rounded-md">
                <span>Earn on your terms</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Turn your underused items into recurring monthly income.
              </h2>
              
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                The average power drill is used for only 13 minutes in its entire lifespan. Cameras sit in drawers between trips. List your gear on Borrow the Future and earn while keeping total control over your availability schedule.
              </p>

              {/* Earnings table sample */}
              <div className="grid grid-cols-3 gap-3 pt-2 text-center">
                <div className="p-3 bg-white/10 rounded-xl border border-white/10">
                  <p className="text-xl font-bold tabular-nums">$180</p>
                  <p className="text-[11px] text-stone-300 mt-0.5">Camera kit / weekend</p>
                </div>
                <div className="p-3 bg-white/10 rounded-xl border border-white/10">
                  <p className="text-xl font-bold tabular-nums">$95</p>
                  <p className="text-[11px] text-stone-300 mt-0.5">Projector / weekend</p>
                </div>
                <div className="p-3 bg-white/10 rounded-xl border border-white/10">
                  <p className="text-xl font-bold tabular-nums">$60</p>
                  <p className="text-[11px] text-stone-300 mt-0.5">Power drill / weekend</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => navigate('/dashboard/listings?new=true')}
                >
                  List an Item Now
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  className="text-white hover:text-white hover:bg-white/10"
                  onClick={() => navigate('/how-it-works#lending')}
                >
                  Learn About Lender Protection
                </Button>
              </div>

            </div>

            <div className="lg:col-span-5 bg-white text-stone-900 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="font-bold text-base text-stone-900">Lender Protection Guarantee</h3>
              
              <div className="space-y-3 text-xs text-stone-600">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-800">Up to $2,500 damage protection</strong>
                    <p className="text-stone-500 mt-0.5">Coverage for eligible repairs or full replacement.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-800">Pre-authorized security deposits</strong>
                    <p className="text-stone-500 mt-0.5">Escrowed before the item leaves your possession.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-800">You set all terms & rules</strong>
                    <p className="text-stone-500 mt-0.5">Set required minimum rental days and accessory lists.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-stone-100 text-xs text-stone-500 flex items-center justify-between">
                <span>Direct bank payout</span>
                <span className="font-semibold text-stone-800">Stripe Escrow Ready</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Community & Sustainability Impact Metrics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-stone-200 rounded-2xl p-8 sm:p-12">
          
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider block mb-1">
              Measurable Impact
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
              Sharing resources builds stronger, greener neighborhoods.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200/80">
              <span className="text-3xl font-extrabold text-stone-900 tabular-nums">1,480+</span>
              <p className="text-xs font-semibold text-stone-800 mt-1">Items shared to date</p>
              <p className="text-xs text-stone-500 mt-0.5">Avoiding redundant consumer purchases</p>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200/80">
              <span className="text-3xl font-extrabold text-emerald-800 tabular-nums">4.2 tons</span>
              <p className="text-xs font-semibold text-stone-800 mt-1">CO₂ emissions prevented</p>
              <p className="text-xs text-stone-500 mt-0.5">From manufacturing and packaging</p>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200/80">
              <span className="text-3xl font-extrabold text-stone-900 tabular-nums">$64,000+</span>
              <p className="text-xs font-semibold text-stone-800 mt-1">Saved by local borrowers</p>
              <p className="text-xs text-stone-500 mt-0.5">Compared to retail purchase prices</p>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200/80">
              <span className="text-3xl font-extrabold text-[#143628] tabular-nums">99.4%</span>
              <p className="text-xs font-semibold text-stone-800 mt-1">Flawless return rate</p>
              <p className="text-xs text-stone-500 mt-0.5">Maintained across all verified community members</p>
            </div>
          </div>

        </div>
      </section>

      {/* 7. Final Call to Action */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
          Ready to experience true access over ownership?
        </h2>
        <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Join thousands of mindful creators, outdoor adventurers, and local homeowners sharing the items they already have.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate('/explore')}
          >
            Start Browsing Gear
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate('/register')}
          >
            Create Free Account
          </Button>
        </div>
      </section>

    </div>
  );
};
