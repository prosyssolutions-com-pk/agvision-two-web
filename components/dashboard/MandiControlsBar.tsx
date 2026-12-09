'use client';

import { useState } from 'react';
import { SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';

export type UnitType = 'Crate' | 'Kg' | 'Ton';
export type DateRangeType = 'today' | '7d' | '30d' | 'all';

interface Props {
  produceOptions: string[];
  selectedProduce: string;
  setSelectedProduce: (v: string) => void;
  selectedGrade: string;
  setSelectedGrade: (v: string) => void;
  selectedMarket: string;
  setSelectedMarket: (v: string) => void;
  dateRange: DateRangeType;
  setDateRange: (v: DateRangeType) => void;
  isPKR: boolean;
  setIsPKR: (v: boolean) => void;
  unit: UnitType;
  setUnit: (v: UnitType) => void;
  crateWeightKg: number;
  setCrateWeightKg: (v: number) => void;
  usdExchangeRate: number;
  setUsdExchangeRate: (v: number) => void;
  rateA: number;
  setRateA: (v: number) => void;
  rateB: number;
  setRateB: (v: number) => void;
  rateReject: number;
  setRateReject: (v: number) => void;
}

export default function MandiControlsBar(p: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-4 sm:px-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-green-600 shrink-0" />
          <h2 className="text-sm font-bold text-slate-900">Daily Mandi Rates, Unit Conversion &amp; Filters</h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 text-xs font-bold">
            <button type="button" onClick={() => p.setIsPKR(true)} className={`px-2.5 py-1 rounded-md ${p.isPKR ? 'bg-green-600 text-white' : 'text-slate-600'}`}>PKR</button>
            <button type="button" onClick={() => p.setIsPKR(false)} className={`px-2.5 py-1 rounded-md ${!p.isPKR ? 'bg-blue-700 text-white' : 'text-slate-600'}`}>USD</button>
          </div>
          <button type="button" onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold">
            <span>{open ? 'Hide' : 'Adjust'}</span>
            {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className={`${open ? 'block' : 'hidden'} md:block p-4 sm:p-6 space-y-5`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Produce Crop</label>
            <select value={p.selectedProduce} onChange={(e) => p.setSelectedProduce(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
              {p.produceOptions.map((c) => <option key={c} value={c}>{c === 'All' ? 'All Produce Crops' : c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Quality Grade</label>
            <select value={p.selectedGrade} onChange={(e) => p.setSelectedGrade(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
              <option value="All">All Grades</option>
              <option value="Grade A">Grade A</option>
              <option value="Grade B">Grade B</option>
              <option value="Reject">Reject</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Destination Market</label>
            <select value={p.selectedMarket} onChange={(e) => p.setSelectedMarket(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
              <option value="All">All Markets</option>
              <option value="Export">Global Export</option>
              <option value="Domestic">Domestic Mandi</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Date Window</label>
            <select value={p.dateRange} onChange={(e) => p.setDateRange(e.target.value as DateRangeType)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
              <option value="all">All Time</option>
              <option value="today">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-bold uppercase text-slate-500">Daily Rates (PKR / {p.unit}) &amp; Weight</span>
            <div className="inline-flex rounded-lg border border-slate-300 bg-slate-50 p-0.5 text-xs font-bold">
              {(['Crate', 'Kg', 'Ton'] as UnitType[]).map((u) => (
                <button key={u} type="button" onClick={() => p.setUnit(u)} className={`px-3 py-1 rounded-md ${p.unit === u ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>Per {u}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div><label className="block text-xs font-semibold text-green-700 mb-1">Grade A (PKR)</label><input type="number" value={p.rateA} onChange={(e) => p.setRateA(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 rounded-lg border border-green-300 text-sm font-semibold" /></div>
            <div><label className="block text-xs font-semibold text-amber-700 mb-1">Grade B (PKR)</label><input type="number" value={p.rateB} onChange={(e) => p.setRateB(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 rounded-lg border border-amber-300 text-sm font-semibold" /></div>
            <div><label className="block text-xs font-semibold text-red-700 mb-1">Reject (PKR)</label><input type="number" value={p.rateReject} onChange={(e) => p.setRateReject(parseFloat(e.target.value) || 0)} className="w-full px-3 py-2 rounded-lg border border-red-300 text-sm font-semibold" /></div>
            <div><label className="block text-xs font-semibold text-slate-700 mb-1">1 Crate = ? Kg</label><input type="number" step="0.5" value={p.crateWeightKg} onChange={(e) => p.setCrateWeightKg(parseFloat(e.target.value) || 1)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold" /></div>
            <div><label className="block text-xs font-semibold text-blue-700 mb-1">1 USD = ? PKR</label><input type="number" step="0.01" value={p.usdExchangeRate} onChange={(e) => p.setUsdExchangeRate(parseFloat(e.target.value) || 1)} className="w-full px-3 py-2 rounded-lg border border-blue-300 text-sm font-semibold" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
