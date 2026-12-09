'use client';

import { useMemo } from 'react';
import { Package, Banknote, Sparkles, ShieldCheck, BarChart3 } from 'lucide-react';

export interface ScanAnalyticsRow {
  id: number;
  produce_name: string;
  grade_rating: string;
  texture_score: number;
  defect_notes: string | null;
  destination_market: string;
  created_at: string;
}

interface Props {
  logs: ScanAnalyticsRow[];
  formattedVolume: string;
  formattedTotalValue: string;
  currencyLabel: string;
  unitLabel: string;
}

export default function BiAnalyticsSection({
  logs,
  formattedVolume,
  formattedTotalValue,
  currencyLabel,
  unitLabel,
}: Props) {
  const stats = useMemo(() => {
    const total = logs.length;
    if (total === 0) {
      return { avgTexture: 0, exportReadiness: 0, countA: 0, countB: 0, countReject: 0, byProduce: [] as { name: string; count: number; gradeAPct: number }[] };
    }

    let textureSum = 0, countA = 0, countB = 0, countReject = 0;
    const cropMap: Record<string, { total: number; gradeA: number }> = {};

    for (const row of logs) {
      textureSum += Number(row.texture_score) || 0;
      if (row.grade_rating === 'Grade A') countA++;
      else if (row.grade_rating === 'Grade B') countB++;
      else countReject++;

      if (!cropMap[row.produce_name]) cropMap[row.produce_name] = { total: 0, gradeA: 0 };
      cropMap[row.produce_name].total++;
      if (row.grade_rating === 'Grade A') cropMap[row.produce_name].gradeA++;
    }

    const byProduce = Object.entries(cropMap)
      .map(([name, val]) => ({
        name,
        count: val.total,
        gradeAPct: Math.round((val.gradeA / val.total) * 100),
      }))
      .sort((a, b) => b.count - a.count);

    return {
      avgTexture: +(textureSum / total).toFixed(1),
      exportReadiness: Math.round((countA / total) * 100),
      countA,
      countB,
      countReject,
      byProduce,
    };
  }, [logs]);

  const totalCount = logs.length || 1;
  const pctA = logs.length ? Math.round((stats.countA / totalCount) * 100) : 0;
  const pctB = logs.length ? Math.round((stats.countB / totalCount) * 100) : 0;
  const pctR = logs.length ? Math.round((stats.countReject / totalCount) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-500">Inspected Volume</span>
            <Package className="w-5 h-5 text-slate-700" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{formattedVolume}</p>
          <p className="text-xs text-slate-500 mt-1">Measured in {unitLabel}s</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-green-700">Batch Valuation</span>
            <Banknote className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-2xl font-extrabold text-green-700 mt-2">{formattedTotalValue}</p>
          <p className="text-xs text-slate-500 mt-1">Currency: {currencyLabel}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-blue-700">Avg AI Texture</span>
            <Sparkles className="w-5 h-5 text-blue-700" />
          </div>
          <p className="text-2xl font-extrabold text-blue-800 mt-2">{stats.avgTexture}%</p>
          <p className="text-xs text-slate-500 mt-1">Gemini Vision score</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-emerald-700">Export Readiness</span>
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-700 mt-2">{stats.exportReadiness}%</p>
          <p className="text-xs text-slate-500 mt-1">Grade A export ratio</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-green-600" /> Grade Tier Distribution
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-green-700">Grade A ({stats.countA} crates)</span>
                <span>{pctA}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-600 rounded-full" style={{ width: `${pctA}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-amber-700">Grade B ({stats.countB} crates)</span>
                <span>{pctB}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: `${pctB}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-red-700">Reject ({stats.countReject} crates)</span>
                <span>{pctR}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-red-600 rounded-full" style={{ width: `${pctR}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-4">Volume by Crop Type</h3>
          {stats.byProduce.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No scans match current filters.</p>
          ) : (
            <div className="space-y-3">
              {stats.byProduce.map((crop) => (
                <div key={crop.name}>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-800">{crop.name} ({crop.count} crates)</span>
                    <span className="text-green-700">{crop.gradeAPct}% Grade A</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-700 rounded-full" style={{ width: `${Math.round((crop.count / totalCount) * 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
