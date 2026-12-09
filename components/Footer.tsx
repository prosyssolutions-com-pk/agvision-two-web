"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <img
                src="/images/agvision_logo.jpg"
                alt="AgVision Logo"
                className="w-8 h-8 object-contain rounded"
              />
              <span className="text-lg font-bold text-white">AgVision Two</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              AI-powered agricultural quality grading, multi-tenant packhouse analytics, and dual-currency export reporting.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Platform
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-green-400">Home</Link></li>
              <li><Link href="/about" className="hover:text-green-400">Grading Standards</Link></li>
              <li><Link href="/dashboard" className="hover:text-green-400">Packhouse Dashboard</Link></li>
              <li><Link href="/contact" className="hover:text-green-400">Contact Support</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              Export Support
            </h3>
            <p className="text-sm text-slate-400">Karachi, Pakistan</p>
            <p className="text-sm text-slate-400 mt-1">Multi-Tenant Cloud Edition</p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-500 text-center">
          © {year} AgVision AgriTech Platform. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
