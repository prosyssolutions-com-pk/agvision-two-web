'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { HardDrive, Trash2, ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';

interface FeedRow {
  id: number;
  produce_name: string;
  grade_rating: string;
  texture_score: number;
  defect_notes: string | null;
  destination_market: string;
  photo_url: string | null;
  created_at: string;
}

interface Props {
  organizationId: string;
  refreshTrigger: number;
  onCleanupComplete: () => void;
}

const PAGE_SIZE = 20;

export default function LiveInspectionFeed({ organizationId, refreshTrigger, onCleanupComplete }: Props) {
  const supabase = createClient();
  const [rows, setRows] = useState<FeedRow[]>([]);
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [photoCount, setPhotoCount] = useState(0);
  const [cleaning, setCleaning] = useState(false);

  async function fetchFeedPage() {
    const from = page * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    const { data, count } = await supabase
      .from('sorting_logs')
      .select('id, produce_name, grade_rating, texture_score, defect_notes, destination_market, photo_url, created_at', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to);

    if (data) setRows(data as FeedRow[]);
    if (typeof count === 'number') setTotalCount(count);

    const { count: withPhotoCount } = await supabase
      .from('sorting_logs')
      .select('id', { count: 'exact', head: true })
      .not('photo_url', 'is', null);

    if (typeof withPhotoCount === 'number') setPhotoCount(withPhotoCount);
  }

  useEffect(() => {
    fetchFeedPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, refreshTrigger]);

  // Guideline A: Delete photos older than 30 days from Storage while keeping analytics rows
  async function handleArchiveOldPhotos() {
    const cutoff = new Date(Date.now() - 30 * 86400000).toISOString();
    const { data: oldScans } = await supabase
      .from('sorting_logs')
      .select('id, photo_url')
      .lt('created_at', cutoff)
      .not('photo_url', 'is', null);

    if (!oldScans || oldScans.length === 0) {
      alert('No photos older than 30 days found. Your storage is already clean!');
      return;
    }

    if (!confirm(`Archive ${oldScans.length} photos older than 30 days? Analytics data will be preserved.`)) return;

    setCleaning(true);
    const fileNames = oldScans
      .map((s) => (s.photo_url ? s.photo_url.split('/').pop() : null))
      .filter((name): name is string => Boolean(name));

    if (fileNames.length > 0) {
      await supabase.storage.from('veg_fruit_scans').remove(fileNames);
    }

    const ids = oldScans.map((s) => s.id);
    await supabase.from('sorting_logs').update({ photo_url: null }).in('id', ids);

    await fetchFeedPage();
    onCleanupComplete();
    setCleaning(false);
  }

  const estimatedMb = ((photoCount * 50) / 1024).toFixed(1);
  const storagePct = Math.min(100, Math.round(((photoCount * 50) / (1024 * 1000)) * 100));
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  const badgeStyle = (grade: string) => {
    if (grade === 'Grade A') return 'bg-green-100 text-green-800';
    if (grade === 'Grade B') return 'bg-amber-100 text-amber-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="space-y-6">
      {/* Guideline A: Free-Tier Storage Monitor */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
            <span className="flex items-center gap-1.5"><HardDrive className="w-4 h-4 text-blue-700" /> Free-Tier Photo Storage ({photoCount} images)</span>
            <span>~{estimatedMb} MB / 1,000 MB ({storagePct}%)</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-700 rounded-full" style={{ width: `${Math.max(2, storagePct)}%` }} />
          </div>
        </div>

        <button
          type="button"
          onClick={handleArchiveOldPhotos}
          disabled={cleaning}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl shrink-0"
        >
          <Trash2 className="w-4 h-4 text-red-600" />
          {cleaning ? 'Archiving...' : 'Clean Photos > 30 Days'}
        </button>
      </div>

      {/* Guideline B: Paginated Live Packhouse Feed */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 sm:px-6 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-bold text-slate-900">Live Packhouse Inspection Feed</h3>
          <span className="text-xs font-semibold text-slate-500">Page {page + 1} of {totalPages}</span>
        </div>

        <div className="divide-y divide-slate-100">
          {rows.length === 0 ? (
            <p className="p-8 text-center text-xs text-slate-500">No scans recorded yet.</p>
          ) : (
            rows.map((item) => (
              <div key={item.id} className="p-4 sm:px-6 flex items-center justify-between gap-4 hover:bg-slate-50/70">
                <div className="flex items-center gap-3.5 min-w-0">
                  {item.photo_url ? (
                    <img src={item.photo_url} alt={item.produce_name} loading="lazy" className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                      <ImageOff className="w-5 h-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-900 truncate">{item.produce_name}</p>
                      <span className={`px-2 py-0.5 text-[11px] font-bold rounded-full ${badgeStyle(item.grade_rating)}`}>
                        {item.grade_rating}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 truncate mt-0.5">{item.defect_notes || 'AI quality verified'}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{item.destination_market} • {new Date(item.created_at).toLocaleString()}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-sm font-extrabold text-slate-900">{item.texture_score}%</p>
                  <p className="text-[11px] text-slate-500">Texture</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination Controls */}
        <div className="p-3 sm:px-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <button
            type="button"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white disabled:opacity-40"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
