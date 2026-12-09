import { ShieldCheck, Globe2, BarChart3 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 sm:py-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          About <span className="text-green-600">AgVision Two</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          Built for agricultural exporters, packhouses, and wholesale mandi operators across Pakistan and global markets to bring objective AI quality verification to fresh produce.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <ShieldCheck className="w-8 h-8 text-green-600 mb-3" />
          <h2 className="text-lg font-bold text-slate-900">Multi-Tenant Isolation</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Every packhouse operates inside an isolated workspace backed by Row-Level Security so scan records, pricing, and export certificates remain strictly private.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <Globe2 className="w-8 h-8 text-blue-700 mb-3" />
          <h2 className="text-lg font-bold text-slate-900">Daily PKR &amp; USD Agility</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Agricultural mandi prices change daily. Managers configure live PKR grade rates, crate-to-kg conversion weights, and USD exchange rates before issuing reports.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <BarChart3 className="w-8 h-8 text-amber-600 mb-3" />
          <h2 className="text-lg font-bold text-slate-900">Audit-Ready Certificates</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Reduce buyer disputes with timestamped AI texture scores, defect explanations, and dual-currency PDF valuation receipts.
          </p>
        </div>
      </div>
    </div>
  );
}