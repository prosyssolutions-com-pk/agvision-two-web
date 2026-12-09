'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { FileText, Download, History, Printer } from 'lucide-react';
import { ScanAnalyticsRow } from './BiAnalyticsSection';

interface SnapshotData {
  orgName: string;
  cityRegion: string;
  managerName: string;
  filters: { produce: string; grade: string; market: string; dateRange: string };
  rates: { rateA: number; rateB: number; rateReject: number; unit: string; crateWeightKg: number; usdExchangeRate: number };
  summary: { countA: number; countB: number; countReject: number; totalCrates: number; totalKg: number; totalTons: number; totalPkr: number; totalUsd: number };
}

interface SavedReport {
  id: string;
  report_title: string;
  snapshot_data: SnapshotData;
  created_at: string;
}

interface Props {
  organizationId: string;
  userId: string;
  orgName: string;
  cityRegion: string;
  managerName: string;
  filteredLogs: ScanAnalyticsRow[];
  selectedProduce: string;
  selectedGrade: string;
  selectedMarket: string;
  dateRange: string;
  unit: string;
  crateWeightKg: number;
  usdExchangeRate: number;
  rateA: number;
  rateB: number;
  rateReject: number;
}

export default function ExportReportPanel(p: Props) {
  const supabase = createClient();
  const [pastReports, setPastReports] = useState<SavedReport[]>([]);
  const [saving, setSaving] = useState(false);
  const [reportTitle, setReportTitle] = useState('');

  async function fetchPastReports() {
    const { data } = await supabase
      .from('export_reports')
      .select('id, report_title, snapshot_data, created_at')
      .order('created_at', { ascending: false })
      .limit(10);
    if (data) setPastReports(data as SavedReport[]);
  }

  useEffect(() => {
    fetchPastReports();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function buildCurrentSnapshot(): SnapshotData {
    let countA = 0, countB = 0, countReject = 0;
    for (const r of p.filteredLogs) {
      if (r.grade_rating === 'Grade A') countA++;
      else if (r.grade_rating === 'Grade B') countB++;
      else countReject++;
    }
    const totalCrates = p.filteredLogs.length;
    const weight = p.crateWeightKg || 10;
    const totalKg = totalCrates * weight;
    const totalTons = +(totalKg / 1000).toFixed(3);
    const mult = p.unit === 'Crate' ? 1 : p.unit === 'Kg' ? weight : weight / 1000;
    const totalPkr = countA * mult * p.rateA + countB * mult * p.rateB + countReject * mult * p.rateReject;
    const totalUsd = +(totalPkr / (p.usdExchangeRate || 278.5)).toFixed(2);

    return {
      orgName: p.orgName,
      cityRegion: p.cityRegion,
      managerName: p.managerName,
      filters: { produce: p.selectedProduce, grade: p.selectedGrade, market: p.selectedMarket, dateRange: p.dateRange },
      rates: { rateA: p.rateA, rateB: p.rateB, rateReject: p.rateReject, unit: p.unit, crateWeightKg: weight, usdExchangeRate: p.usdExchangeRate },
      summary: { countA, countB, countReject, totalCrates, totalKg, totalTons, totalPkr: Math.round(totalPkr), totalUsd },
    };
  }
  function openPrintableCertificate(id: string, title: string, dateStr: string, snap: SnapshotData) {
    const win = window.open('', '_blank', 'width=850,height=900');
    if (!win) { alert('Please allow pop-ups to view the PDF certificate.'); return; }

    win.document.write(`
      <html>
        <head>
          <title>${title} - AgVision Certificate</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 32px; color: #0f172a; }
            .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #16a34a; padding-bottom: 16px; }
            .brand { display: flex; align-items: center; gap: 12px; }
            .brand img { width: 48px; height: 48px; object-fit: contain; }
            .badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: bold; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 20px; font-size: 13px; }
            .box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; background: #f8fafc; }
            table { width: 100%; border-collapse: collapse; margin-top: 24px; font-size: 13px; }
            th { background: #1e293b; color: white; text-align: left; padding: 10px; }
            td { border-bottom: 1px solid #e2e8f0; padding: 10px; }
            .totals { margin-top: 24px; background: #f0fdf4; border: 2px solid #16a34a; border-radius: 10px; padding: 16px; display: flex; justify-content: space-between; }
            .footer { margin-top: 32px; font-size: 11px; color: #64748b; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 12px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="brand">
              <img src="${window.location.origin}/images/agvision_logo.jpg" alt="AgVision" />
              <div>
                <h2 style="margin:0;">${snap.orgName}</h2>
                <p style="margin:2px 0 0; font-size:12px; color:#475569;">Origin: ${snap.cityRegion} • Verified by AgVision AI</p>
              </div>
            </div>
            <div style="text-align:right;">
              <span class="badge">DUAL-CURRENCY EXPORT CERTIFICATE</span>
              <p style="margin:6px 0 0; font-size:11px; color:#475569;">Date: ${new Date(dateStr).toLocaleString()}</p>
            </div>
          </div>

          <h3 style="margin-top:20px;">${title}</h3>
          <div class="grid">
            <div class="box">
              <strong>Batch &amp; Filter Scope</strong><br/>
              Crop: ${snap.filters.produce} | Grade: ${snap.filters.grade}<br/>
              Market: ${snap.filters.market} | Window: ${snap.filters.dateRange}<br/>
              Issued By: ${snap.managerName}
            </div>
            <div class="box">
              <strong>Locked Daily Mandi Rates &amp; FX</strong><br/>
              Grade A: Rs. ${snap.rates.rateA}/${snap.rates.unit} | Grade B: Rs. ${snap.rates.rateB}/${snap.rates.unit}<br/>
              Reject: Rs. ${snap.rates.rateReject}/${snap.rates.unit} | 1 Crate = ${snap.rates.crateWeightKg} Kg<br/>
              Exchange Rate: 1 USD = Rs. ${snap.rates.usdExchangeRate}
            </div>
          </div>

          <table>
            <thead>
              <tr><th>Quality Tier</th><th>Crates</th><th>Weight (Kg)</th><th>Weight (Tons)</th><th>Rate (PKR/${snap.rates.unit})</th></tr>
            </thead>
            <tbody>
              <tr><td>Grade A (Export)</td><td>${snap.summary.countA}</td><td>${snap.summary.countA * snap.rates.crateWeightKg}</td><td>${((snap.summary.countA * snap.rates.crateWeightKg) / 1000).toFixed(3)}</td><td>Rs. ${snap.rates.rateA}</td></tr>
              <tr><td>Grade B (Commercial)</td><td>${snap.summary.countB}</td><td>${snap.summary.countB * snap.rates.crateWeightKg}</td><td>${((snap.summary.countB * snap.rates.crateWeightKg) / 1000).toFixed(3)}</td><td>Rs. ${snap.rates.rateB}</td></tr>
              <tr><td>Reject</td><td>${snap.summary.countReject}</td><td>${snap.summary.countReject * snap.rates.crateWeightKg}</td><td>${((snap.summary.countReject * snap.rates.crateWeightKg) / 1000).toFixed(3)}</td><td>Rs. ${snap.rates.rateReject}</td></tr>
            </tbody>
          </table>

          <div class="totals">
            <div><strong>Total Volume:</strong> ${snap.summary.totalCrates} Crates (${snap.summary.totalKg.toLocaleString()} Kg / ${snap.summary.totalTons} Tons)</div>
            <div style="text-align:right;">
              <div style="font-size:18px; font-weight:bold; color:#166534;">PKR: Rs. ${snap.summary.totalPkr.toLocaleString()}</div>
              <div style="font-size:16px; font-weight:bold; color:#1d4ed8;">USD: $${snap.summary.totalUsd.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            </div>
          </div>

          <div class="footer">Certificate Verification ID: ${id} • Generated via AgVision Two Multi-Tenant BI</div>
          <script>window.onload = () => window.print();</script>
        </body>
      </html>
    `);
    win.document.close();
  }

  async function handleGeneratePdf() {
    setSaving(true);
    const snap = buildCurrentSnapshot();
    const title = reportTitle.trim() || `${p.selectedProduce} Export Valuation (${new Date().toLocaleDateString()})`;
    const newId = crypto.randomUUID();

    const { error } = await supabase.from('export_reports').insert({
      id: newId,
      organization_id: p.organizationId,
      generated_by: p.userId,
      report_title: title,
      snapshot_data: snap,
    });

    setSaving(false);
    if (error) { alert(`Report save error: ${error.message}`); return; }

    setReportTitle('');
    await fetchPastReports();
    openPrintableCertificate(newId, title, new Date().toISOString(), snap);
  }

    function handleExportCsv() {
    const headers = ['ID', 'Produce', 'Grade', 'Texture_Score', 'Defect_Notes', 'Market', 'Created_At'];
    const lines = p.filteredLogs.map((r) =>
      [r.id, r.produce_name, r.grade_rating, r.texture_score, `"${(r.defect_notes || '').replace(/"/g, '""')}"`, r.destination_market, r.created_at].join(',')
    );
    const blob = new Blob([[headers.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', `agvision_export_${Date.now()}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }


  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-green-600" /> Dual-Currency Export Reports (PKR &amp; USD)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Locks today&apos;s mandi rates and FX rate into a verified certificate using 0 KB of file storage.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <input
            type="text"
            value={reportTitle}
            onChange={(e) => setReportTitle(e.target.value)}
            placeholder="Optional certificate title..."
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
          />
          <button
            type="button"
            onClick={handleGeneratePdf}
            disabled={saving}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-green-600 hover:bg-green-700 rounded-xl shadow-sm"
          >
            <Printer className="w-4 h-4" />
            {saving ? 'Locking Rates...' : 'Generate Dual-Currency PDF'}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
          >
            <Download className="w-4 h-4" /> CSV
          </button>
        </div>
      </div>

      {pastReports.length > 0 && (
        <div className="pt-4 border-t border-slate-100">
          <p className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5 mb-2.5">
            <History className="w-3.5 h-3.5" /> Locked Historical Certificates (Click to Re-Print)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {pastReports.map((rep) => (
              <button
                key={rep.id}
                type="button"
                onClick={() => openPrintableCertificate(rep.id, rep.report_title, rep.created_at, rep.snapshot_data)}
                className="text-left p-3.5 rounded-xl border border-slate-200 hover:border-green-500 hover:bg-green-50/30 transition-colors"
              >
                <p className="text-xs font-bold text-slate-900 truncate">{rep.report_title}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{new Date(rep.created_at).toLocaleDateString()}</p>
                <p className="text-xs font-extrabold text-green-700 mt-1">
                  Rs. {rep.snapshot_data?.summary?.totalPkr?.toLocaleString()} • ${rep.snapshot_data?.summary?.totalUsd?.toLocaleString()}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
