'use client';


import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Building2, MapPin, Scale, ShieldCheck, PlusCircle, RefreshCw } from 'lucide-react';
import MandiControlsBar, { UnitType, DateRangeType } from '@/components/dashboard/MandiControlsBar';
import BiAnalyticsSection, { ScanAnalyticsRow } from '@/components/dashboard/BiAnalyticsSection';
import LiveInspectionFeed from '@/components/dashboard/LiveInspectionFeed';
// 1. Add import at top of app/dashboard/page.tsx:
import ExportReportPanel from '@/components/dashboard/ExportReportPanel';
//1. Add import at top of app/dashboard/page.tsx:
import TeamOperatorsPanel from '@/components/dashboard/TeamOperatorsPanel';

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [logs, setLogs] = useState<ScanAnalyticsRow[]>([]);
  const [simulating, setSimulating] = useState(false);

  const [selectedProduce, setSelectedProduce] = useState('All');
  const [selectedGrade, setSelectedGrade] = useState('All');
  const [selectedMarket, setSelectedMarket] = useState('All');
  const [dateRange, setDateRange] = useState<DateRangeType>('all');

  const [isPKR, setIsPKR] = useState(true);
  const [unit, setUnit] = useState<UnitType>('Crate');
  const [crateWeightKg, setCrateWeightKg] = useState(10);
  const [usdExchangeRate, setUsdExchangeRate] = useState(278.5);
  const [rateA, setRateA] = useState(500);
  const [rateB, setRateB] = useState(300);
  const [rateReject, setRateReject] = useState(50);

  async function loadDashboardData() {
    const { data: authData } = await supabase.auth.getUser();
    if (!authData.user) { router.replace('/login'); return; }

    const { data: profileData } = await supabase
      .from('profiles')
      .select('id, full_name, role, organization_id, organizations(id, name, city_region, default_crate_kg)')
      .eq('id', authData.user.id)
      .single();

    if (profileData) {
      setProfile(profileData);
      if ((profileData as any).organizations?.default_crate_kg) {
        setCrateWeightKg(Number((profileData as any).organizations.default_crate_kg));
      }
    }

    const { data: scanRows } = await supabase
      .from('sorting_logs')
      .select('id, produce_name, grade_rating, texture_score, defect_notes, destination_market, created_at')
      .order('created_at', { ascending: false });

    if (scanRows) setLogs(scanRows as ScanAnalyticsRow[]);
    setLoading(false);
  }

  // useEffect(() => { loadDashboardData(); }, []);
  useEffect(() => {
  setNowMs(Date.now());
  loadDashboardData();
}, []);

  const validLogs = useMemo(
    () => logs.filter((i) => !['Analyzing...', 'Not Produce', 'Blurry Scan'].includes(i.produce_name)),
    [logs]
  );

  const produceOptions = useMemo(
    () => ['All', ...Array.from(new Set(validLogs.map((i) => i.produce_name))).sort()],
    [validLogs]
  );
const [nowMs, setNowMs] = useState<number>(0);
    // const [nowMs] = useState(() => Date.now());
  const filteredLogs = useMemo(() => {
    return validLogs.filter((item) => {
      if (selectedProduce !== 'All' && item.produce_name !== selectedProduce) return false;
      if (selectedGrade !== 'All' && item.grade_rating !== selectedGrade) return false;
      if (selectedMarket !== 'All' && item.destination_market !== selectedMarket) return false;
      if (dateRange !== 'all' && nowMs > 0) {
        const diffDays = (nowMs - new Date(item.created_at).getTime()) / 86400000;
        if (dateRange === 'today' && diffDays > 1) return false;
        if (dateRange === '7d' && diffDays > 7) return false;
        if (dateRange === '30d' && diffDays > 30) return false;
      }
      return true;
    });
  }, [validLogs, selectedProduce, selectedGrade, selectedMarket, dateRange, nowMs]);

  // const now = new Date();
  // const filteredLogs = useMemo(() => {
    
  //   return validLogs.filter((item) => {
  //     if (selectedProduce !== 'All' && item.produce_name !== selectedProduce) return false;
  //     if (selectedGrade !== 'All' && item.grade_rating !== selectedGrade) return false;
  //     if (selectedMarket !== 'All' && item.destination_market !== selectedMarket) return false;
  //     if (dateRange !== 'all') {
  //       const diffDays = (now.getTime() - new Date(item.created_at).getTime()) / 86400000;
  //       if (dateRange === 'today' && diffDays > 1) return false;
  //       if (dateRange === '7d' && diffDays > 7) return false;
  //       if (dateRange === '30d' && diffDays > 30) return false;
  //     }
  //     return true;
  //   });
  // }, [validLogs, selectedProduce, selectedGrade, selectedMarket, dateRange]);

  const unitMultiplier = unit === 'Crate' ? 1 : unit === 'Kg' ? crateWeightKg || 10 : (crateWeightKg || 10) / 1000;
  const totalQty = filteredLogs.length * unitMultiplier;
  const formattedVolume = unit === 'Ton' ? `${totalQty.toFixed(2)} Tons` : unit === 'Kg' ? `${totalQty.toLocaleString()} Kg` : `${totalQty.toLocaleString()} Crates`;

  const totalPkr = filteredLogs.reduce((sum, r) => {
    const rate = r.grade_rating === 'Grade A' ? rateA : r.grade_rating === 'Grade B' ? rateB : rateReject;
    return sum + unitMultiplier * rate;
  }, 0);

  const formattedTotalValue = isPKR
    ? `Rs. ${Math.round(totalPkr).toLocaleString()}`
    : `$${(totalPkr / (usdExchangeRate || 278.5)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  // async function handleSimulateScan() {
  //   if (!profile) return;
  //   setSimulating(true);
  //   const samples = [
  //     { produce_name: 'Apple', grade_rating: 'Grade A', texture_score: 94.5, defect_notes: 'Crisp skin, uniform color', destination_market: 'Export' },
  //     { produce_name: 'Mango', grade_rating: 'Grade A', texture_score: 92.0, defect_notes: 'Zero blemishes, firm ripeness', destination_market: 'Export' },
  //     { produce_name: 'Potato', grade_rating: 'Grade B', texture_score: 79.4, defect_notes: 'Minor surface soil', destination_market: 'Domestic' },
  //     { produce_name: 'Garlic', grade_rating: 'Reject', texture_score: 58.0, defect_notes: 'Visible bruising and sprouting', destination_market: 'Domestic' },
  //   ];
  //   await supabase.from('sorting_logs').insert({ organization_id: profile.organization_id, scanned_by: profile.id, ...samples[Math.floor(Math.random() * samples.length)] });
  //   await loadDashboardData();
  //   setSimulating(false);
  // }


async function handleSimulateScan() {
  if (!profile) return;
  setSimulating(true);
  const samples = [
    { produce_name: 'Apple', grade_rating: 'Grade A', texture_score: 94.5, defect_notes: 'Crisp skin, uniform color', destination_market: 'Export' },
    { produce_name: 'Mango', grade_rating: 'Grade A', texture_score: 92.0, defect_notes: 'Zero blemishes, firm ripeness', destination_market: 'Export' },
    { produce_name: 'Potato', grade_rating: 'Grade B', texture_score: 79.4, defect_notes: 'Minor surface soil', destination_market: 'Domestic' },
    { produce_name: 'Garlic', grade_rating: 'Reject', texture_score: 58.0, defect_notes: 'Visible bruising and sprouting', destination_market: 'Domestic' },
  ];
  const { error } = await supabase.from('sorting_logs').insert({
    organization_id: profile.organization_id,
    scanned_by: profile.id,
    ...samples[Math.floor(Math.random() * samples.length)],
  });
  if (error) {
    alert(`Scan insert blocked: ${error.message}`);
  } else {
    await loadDashboardData();
  }
  setSimulating(false);
}



  if (loading) return <div className="min-h-[60vh] flex items-center justify-center text-sm font-semibold text-slate-600">Loading workspace...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-bold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /><span>Multi-Tenant Workspace Active</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-green-600 shrink-0" /><span>{profile?.organizations?.name || 'Packhouse Dashboard'}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">Manager: <span className="font-semibold">{profile?.full_name}</span> ({profile?.role})</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 flex items-center gap-1.5 text-xs sm:text-sm font-semibold"><MapPin className="w-4 h-4 text-blue-700" /> {profile?.organizations?.city_region || 'Pakistan'}</span>
          <span className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 flex items-center gap-1.5 text-xs sm:text-sm font-semibold"><Scale className="w-4 h-4 text-green-600" /> 1 Crate = {crateWeightKg} Kg</span>
          <button type="button" onClick={handleSimulateScan} disabled={simulating} className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl shadow-sm">
            {simulating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <PlusCircle className="w-4 h-4" />} Simulate Mobile Scan
          </button>
        </div>
      </div>

      <MandiControlsBar produceOptions={produceOptions} selectedProduce={selectedProduce} setSelectedProduce={setSelectedProduce} selectedGrade={selectedGrade} setSelectedGrade={setSelectedGrade} selectedMarket={selectedMarket} setSelectedMarket={setSelectedMarket} dateRange={dateRange} setDateRange={setDateRange} isPKR={isPKR} setIsPKR={setIsPKR} unit={unit} setUnit={setUnit} crateWeightKg={crateWeightKg} setCrateWeightKg={setCrateWeightKg} usdExchangeRate={usdExchangeRate} setUsdExchangeRate={setUsdExchangeRate} rateA={rateA} setRateA={setRateA} rateB={rateB} setRateB={setRateB} rateReject={rateReject} setRateReject={setRateReject} />
      <BiAnalyticsSection logs={filteredLogs} formattedVolume={formattedVolume} formattedTotalValue={formattedTotalValue} currencyLabel={isPKR ? 'PKR (Rs.)' : 'USD ($)'} unitLabel={unit} />
    {/* // Add import at top of app/dashboard/page.tsx:


//import LiveInspectionFeed from '@/components/dashboard/LiveInspectionFeed';

// Inside JSX right below : */}
{profile?.organization_id && (
  <LiveInspectionFeed
    organizationId={profile.organization_id}
    refreshTrigger={logs.length}
    onCleanupComplete={loadDashboardData}
  />
      )}
      
{/* // 2. Render right below <LiveInspectionFeed ... />: */}
{profile?.organization_id && (
  <ExportReportPanel
    organizationId={profile.organization_id}
    userId={profile.id}
    orgName={profile.organizations?.name || 'Packhouse'}
    cityRegion={profile.organizations?.city_region || 'Pakistan'}
    managerName={profile.full_name}
    filteredLogs={filteredLogs}
    selectedProduce={selectedProduce}
    selectedGrade={selectedGrade}
    selectedMarket={selectedMarket}
    dateRange={dateRange}
    unit={unit}
    crateWeightKg={crateWeightKg}
    usdExchangeRate={usdExchangeRate}
    rateA={rateA}
    rateB={rateB}
    rateReject={rateReject}
        />
        
        

      )}
       {/* 2. Render right below ExportReportPanel ... / */}
      {profile?.organization_id && (
  <TeamOperatorsPanel
    organizationId={profile.organization_id}
    isManager={profile.role === 'manager' || profile.role === 'admin'}
  />
)}
    </div>
  );
}

