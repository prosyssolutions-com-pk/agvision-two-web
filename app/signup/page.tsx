'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Building2, UserPlus } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const supabase = createClient();

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [cityRegion, setCityRegion] = useState('Karachi, Sindh');
  const [defaultCrateKg, setDefaultCrateKg] = useState('10');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    // 1. Create Supabase Auth Account
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });

    if (authError || !authData.user) {
      setLoading(false);
      setErrorMsg(authError?.message || 'Unable to create user account.');
      return;
    }

    // 2. Generate Organization UUID client-side so we don't need .select() before profile exists
    const newOrgId = crypto.randomUUID();

    const { error: orgError } = await supabase.from('organizations').insert({
      id: newOrgId,
      name: companyName.trim(),
      city_region: cityRegion.trim() || 'Pakistan',
      default_crate_kg: parseFloat(defaultCrateKg) || 10.0,
    });

    if (orgError) {
      setLoading(false);
      setErrorMsg(`Organization setup failed: ${orgError.message}`);
      return;
    }

    // 3. Create Manager Profile linked to Organization
    const { error: profileError } = await supabase.from('profiles').insert({
      id: authData.user.id,
      organization_id: newOrgId,
      full_name: fullName.trim(),
      role: 'manager',
    });

    setLoading(false);

    if (profileError) {
      setErrorMsg(`Profile setup failed: ${profileError.message}`);
      return;
    }

    router.push('/dashboard');
    router.refresh();
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12 sm:py-16">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Register Packhouse</h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Create your multi-tenant workspace on AgVision Two
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Manager Full Name *
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Zuhair Ahmed Faruqi"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Packhouse / Export Company Name *
            </label>
            <input
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Quetta Valley Exports"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Origin City / Province *
              </label>
              <input
                type="text"
                required
                value={cityRegion}
                onChange={(e) => setCityRegion(e.target.value)}
                placeholder="Multan, Punjab"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Default Crate Weight (Kg) *
              </label>
              <input
                type="number"
                step="0.1"
                min="0.5"
                required
                value={defaultCrateKg}
                onChange={(e) => setDefaultCrateKg(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Work Email *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="manager@packhouse.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Password (min 6 characters) *
            </label>
            <input
              type="password"
              minLength={6}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3 text-sm font-bold text-white bg-green-600 hover:bg-green-700 disabled:opacity-60 rounded-xl transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            {loading ? 'Creating Workspace...' : 'Create Packhouse Account'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already registered?{' '}
          <Link href="/login" className="font-semibold text-blue-700 hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}
