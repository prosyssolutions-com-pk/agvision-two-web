import Link from 'next/link';
import { Camera, Cpu, FileSpreadsheet, CheckCircle2, AlertTriangle, XCircle, Smartphone } from 'lucide-react';


// Replace YOUR_GITHUB_APK_URL below with your copied GitHub Releases link
const APK_DOWNLOAD_URL =
  'https://github.com/prosyssolutions-com-pk/agvision-two-web/releases/download/v1.0.0/AgVision_Two_v1.0.0.apk';
  
export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-green-50/80 to-slate-50 py-14 sm:py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-bold mb-6">
            <span>AgVision Two • Multi-Tenant Export Intelligence</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            AI Quality Grading for{' '}
            <span className="text-green-600">Global Agricultural Exports</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Capture produce scans on mobile, verify export grades with computer vision, track daily PKR &amp; USD mandi valuations, and generate verified PDF certificates.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/signup"
              className="w-full sm:w-auto px-7 py-3.5 text-base font-bold text-white bg-green-600 hover:bg-green-700 rounded-xl shadow-sm transition-colors"
            >
              Register Packhouse
            </Link>
            
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-7 py-3.5 text-base font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl shadow-sm transition-colors"
            >
              Open Live Dashboard
            </Link>

             <a
              href={APK_DOWNLOAD_URL}
              download="AgVision-Two-v1.0.0.apk"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-slate-900 bg-white hover:bg-slate-100 border-2 border-slate-300 rounded-xl shadow-sm transition-colors"
            >
              <Smartphone className="w-5 h-5 text-green-600" />
              Download Android App (v1.0)
            </a>
          </div>

          
        </div>

      </section>

      {/* 3-Step Workflow */}
      <section className="py-12 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">How AgVision Works</h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            From warehouse floor to international export certificate in three steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-700 flex items-center justify-center mb-4">
              <Camera className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">1. Mobile Field Scan</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Packhouse operators snap produce crates using the AgVision Flutter mobile app with instant cloud compression.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">2. AI Vision Quality Audit</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Gemini Vision inspects shape, skin blemishes, and freshness—assigning exact texture scores and defect notes.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">3. Dual-Currency BI &amp; PDF</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Managers enter daily PKR rates, convert Crate/Kg/Ton volumes, and export dual-currency PKR &amp; USD PDF receipts.
            </p>
          </div>
        </div>
      </section>

      {/* Grading Standards Preview */}
      <section className="py-12 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Strict Export Grading Tiers</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border-2 border-green-500/30 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-green-100 text-green-800">
                Grade A
              </span>
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">90.0% – 100%</p>
            <p className="mt-2 text-sm text-slate-600">
              Premium export quality with uniform shape, zero blemishes, zero sprouts, and crisp skin texture.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border-2 border-amber-500/30 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-amber-100 text-amber-800">
                Grade B
              </span>
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">70.0% – 89.9%</p>
            <p className="mt-2 text-sm text-slate-600">
              Commercial domestic or regional grade with minor surface dirt, slight scratches, or uneven sizing.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border-2 border-red-500/30 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-red-100 text-red-800">
                Reject
              </span>
              <XCircle className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">Below 70.0%</p>
            <p className="mt-2 text-sm text-slate-600">
              Visible rot, mold, severe bruising, or sprouting—automatically separated from export shipments.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
