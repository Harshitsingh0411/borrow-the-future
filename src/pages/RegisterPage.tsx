import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FormField, Input, Select } from '../components/common/FormField';
import { Button } from '../components/common/Button';
import { Info, CheckCircle2 } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { navigate, showToast, updateUserProfile } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [intent, setIntent] = useState<'borrow' | 'lend' | 'both'>('both');
  const [neighborhood, setNeighborhood] = useState('Mission District, San Francisco');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!email.trim() || !email.includes('@')) newErrors.email = 'Valid email is required';
    if (!password.trim() || password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (!agreed) newErrors.agreed = 'Please agree to the Community Guidelines & Terms';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      updateUserProfile({
        name: name.trim(),
        email: email.trim(),
        location: neighborhood,
      });
      showToast('Registration successful! Welcome to Borrow the Future.');
      navigate('/dashboard');
    }, 600);
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-12 sm:py-16 space-y-6">
      
      {/* Pending integration banner */}
      <div className="p-3 bg-amber-50 border border-amber-200/80 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong>Registration Simulation</strong>
          <p className="text-amber-800 mt-0.5">
            Creates a local verified member session ready for PostgreSQL and FastAPI sync.
          </p>
        </div>
      </div>

      <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">Create an Account</h1>
          <p className="text-xs text-stone-500 mt-1">
            Access thousands of items near you and put underused gear to work.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Full Legal Name" error={errors.name} required>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jordan Vance"
            />
          </FormField>

          <FormField label="Email Address" error={errors.email} required>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jordan@domain.com"
            />
          </FormField>

          <FormField label="Create Password" error={errors.password} hint="Must be at least 8 characters" required>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </FormField>

          <FormField label="Primary Intention">
            <Select value={intent} onChange={(e) => setIntent(e.target.value as any)}>
              <option value="both">Both borrow and list my equipment</option>
              <option value="borrow">Mainly borrow items from neighbors</option>
              <option value="lend">Mainly list my own items to earn</option>
            </Select>
          </FormField>

          <FormField label="Your Neighborhood">
            <Input
              type="text"
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              placeholder="e.g. Mission District, San Francisco"
            />
          </FormField>

          <div className="pt-2">
            <label className="flex items-start gap-2 text-xs text-stone-600 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="rounded text-[#143628] mt-0.5"
              />
              <span>
                I agree to the Community Trust Guidelines, the $2,500 guarantee terms, and verified identity requirements.
              </span>
            </label>
            {errors.agreed && <p className="text-xs text-rose-600 mt-1 font-medium">{errors.agreed}</p>}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isLoading}
          >
            Complete Registration
          </Button>
        </form>

        <div className="pt-2 text-center text-xs text-stone-500">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-[#143628] font-bold hover:underline cursor-pointer"
          >
            Sign in
          </button>
        </div>
      </div>

    </div>
  );
};
