import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FormField, Input } from '../components/common/FormField';
import { Button } from '../components/common/Button';
import { ShieldCheck, Info, ArrowRight, UserCheck } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { navigate, showToast, setActiveRole } = useApp();
  const [email, setEmail] = useState('alex.rivera@example.com');
  const [password, setPassword] = useState('password123');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim() || !email.includes('@')) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!password.trim() || password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      showToast('Signed in successfully (Demo Session)');
      navigate('/dashboard');
    }, 600);
  };

  const handleQuickLogin = (role: 'borrower' | 'lender') => {
    setActiveRole(role);
    showToast(`Loaded demo session as ${role === 'lender' ? 'Item Owner' : 'Borrower'}.`);
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-16 space-y-6">
      
      {/* Notice regarding pending backend */}
      <div className="p-3 bg-amber-50 border border-amber-200/80 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong>Frontend Preview Environment</strong>
          <p className="text-amber-800 mt-0.5">
            Full auth is wired for presentation. Real JWT / OAuth integration will connect to the Python FastAPI backend.
          </p>
        </div>
      </div>

      <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">Welcome Back</h1>
          <p className="text-xs text-stone-500 mt-1">
            Access your borrowing reservations and managed equipment listings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Email Address" error={errors.email} required>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
            />
          </FormField>

          <FormField label="Password" error={errors.password} required>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </FormField>

          <div className="flex items-center justify-between text-xs text-stone-600">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded text-[#143628]" />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => showToast('Password reset link simulated: check your email in a live system.', 'info')}
              className="hover:underline text-stone-700 cursor-pointer"
            >
              Forgot password?
            </button>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isLoading}
          >
            Sign In to Dashboard
          </Button>
        </form>

        {/* Demo Fast-Switch */}
        <div className="pt-4 border-t border-stone-100 space-y-2">
          <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-wider block text-center">
            Instant Demo Sign-In
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickLogin('lender')}
              className="p-2.5 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-lg text-xs font-medium text-stone-800 transition-colors cursor-pointer text-center"
            >
              Sign in as <strong className="block text-[#143628]">Gear Owner</strong>
            </button>
            <button
              onClick={() => handleQuickLogin('borrower')}
              className="p-2.5 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-lg text-xs font-medium text-stone-800 transition-colors cursor-pointer text-center"
            >
              Sign in as <strong className="block text-[#143628]">Borrower</strong>
            </button>
          </div>
        </div>

        <div className="pt-2 text-center text-xs text-stone-500">
          Don't have an account yet?{' '}
          <button
            onClick={() => navigate('/register')}
            className="text-[#143628] font-bold hover:underline cursor-pointer"
          >
            Create an account
          </button>
        </div>
      </div>

    </div>
  );
};
