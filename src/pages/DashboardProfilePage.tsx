import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { FormField, Input, Textarea } from '../components/common/FormField';
import { Button } from '../components/common/Button';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  CreditCard, 
  Lock,
  User,
  Star
} from 'lucide-react';

export const DashboardProfilePage: React.FC = () => {
  const { currentUser, updateUserProfile, showToast } = useApp();

  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [location, setLocation] = useState(currentUser.location);
  const [bio, setBio] = useState(currentUser.bio);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      email,
      phone,
      location,
      bio,
    });
  };

  return (
    <DashboardLayout
      title="Profile & Trust Settings"
      subtitle="Manage your identity credentials, community reputation, and payment payout settings."
    >
      <div className="space-y-6">
        
        {/* Verification Status Card */}
        <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div>
              <h3 className="font-bold text-base text-stone-900">Community Trust Score</h3>
              <p className="text-xs text-stone-500">Verified credentials build trust with borrowers and lenders.</p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-[#E8EFE9] text-[#143628] rounded-lg text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-800" />
              <span>Level 3 Trust Verified</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200/90 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-stone-800">Government Photo ID</p>
                <p className="text-[11px] text-stone-500">Verified CA Driver's Lic</p>
              </div>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200/90 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-stone-800">Phone & SMS Auth</p>
                <p className="text-[11px] text-stone-500">{currentUser.phone}</p>
              </div>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200/90 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-stone-800">Verified Email</p>
                <p className="text-[11px] text-stone-500">{currentUser.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Profile Form */}
        <form onSubmit={handleSave} className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-5">
          <div className="pb-3 border-b border-stone-100">
            <h3 className="font-bold text-base text-stone-900">Personal Information</h3>
            <p className="text-xs text-stone-500">Visible to neighbors when coordinating pickup.</p>
          </div>

          <div className="flex items-center gap-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-full object-cover border-2 border-stone-200"
            />
            <div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => showToast('Photo upload simulated for local state.', 'info')}
              >
                Change Avatar Photo
              </Button>
              <p className="text-[11px] text-stone-400 mt-1">Recommended: clean face portrait</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Full Name" required>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </FormField>

            <FormField label="Email Address" required>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </FormField>

            <FormField label="Phone Number" required>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </FormField>

            <FormField label="Neighborhood & City" required>
              <Input value={location} onChange={(e) => setLocation(e.target.value)} />
            </FormField>
          </div>

          <FormField label="Community Bio & Borrowing Etiquette">
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              placeholder="Tell neighbors what you enjoy doing, what gear you share, and your care philosophy..."
            />
          </FormField>

          <div className="pt-3 border-t border-stone-100 flex justify-end">
            <Button type="submit" variant="primary" size="md">
              Save Profile Changes
            </Button>
          </div>
        </form>

        {/* Payout & Banking Settings */}
        <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="pb-3 border-b border-stone-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-stone-900">Lender Payout Method</h3>
              <p className="text-xs text-stone-500">Direct deposits from peer borrowing fees.</p>
            </div>
            <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded">
              Stripe Connected
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-stone-50 rounded-xl border border-stone-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg border border-stone-200 text-stone-700">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-stone-900">Chase Checking (•••• 8821)</p>
                <p className="text-[11px] text-stone-500">Direct deposit · 24-hr payout cycle</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => showToast('Stripe dashboard management simulated.', 'info')}
            >
              Update Payout Account
            </Button>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};
