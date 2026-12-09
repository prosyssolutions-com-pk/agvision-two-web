'use client';

import { useEffect, useState } from 'react';
import { Users, UserPlus, Shield, Smartphone, Trash2 } from 'lucide-react';

interface TeamMember {
  id: string;
  full_name: string;
  role: string;
  created_at: string;
}

interface Props {
  organizationId: string;
  isManager: boolean;
}

export default function TeamOperatorsPanel({ organizationId, isManager }: Props) {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  async function loadTeam() {
    const res = await fetch(`/api/operators?orgId=${organizationId}`);
    const json = await res.json();
    if (json.operators) setMembers(json.operators);
  }

  useEffect(() => {
    if (organizationId) loadTeam();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [organizationId]);

  async function handleAddOperator(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    setStatusMsg(null);

    const res = await fetch('/api/operators', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password, organizationId }),
    });
    const json = await res.json();
    setCreating(false);

    if (!res.ok) {
      setStatusMsg({ type: 'err', text: json.error || 'Could not create operator.' });
      return;
    }

    setStatusMsg({ type: 'ok', text: `Operator "${fullName}" created!` });
    setFullName('');
    setEmail('');
    setPassword('');
    await loadTeam();
  }

  async function handleDeleteOperator(member: TeamMember) {
    if (!confirm(`Remove operator "${member.full_name}"? They will no longer be able to sign in, but their past scans will stay preserved.`)) {
      return;
    }

    setDeletingId(member.id);
    setStatusMsg(null);

    const res = await fetch('/api/operators', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ operatorId: member.id, organizationId }),
    });
    const json = await res.json();
    setDeletingId(null);

    if (!res.ok) {
      setStatusMsg({ type: 'err', text: json.error || 'Delete failed.' });
      return;
    }

    setStatusMsg({ type: 'ok', text: `Operator "${member.full_name}" removed.` });
    await loadTeam();
  }

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-700" /> Packhouse Team &amp; Mobile Operators
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Create or revoke Flutter scanner logins for warehouse operators under your organization.
          </p>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-800">
          {members.length} Active Staff
        </span>
      </div>

      {isManager && (
        <form onSubmit={handleAddOperator} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          {statusMsg && (
            <div className={`p-2.5 rounded-lg text-xs font-semibold ${statusMsg.type === 'ok' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
              {statusMsg.text}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Operator Name (e.g. Bilal)" className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm" />
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="operator@packhouse.com" className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm" />
            <input type="password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Temp Password (6+ chars)" className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm" />
          </div>

          <button type="submit" disabled={creating} className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl">
            <UserPlus className="w-4 h-4" />
            {creating ? 'Creating Login...' : 'Create Mobile Operator Account'}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {members.map((m) => (
          <div key={m.id} className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-slate-900">{m.full_name}</p>
              <p className="text-[11px] text-slate-500">Joined {new Date(m.created_at).toLocaleDateString()}</p>
            </div>

            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${m.role === 'manager' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                {m.role === 'manager' ? <Shield className="w-3 h-3" /> : <Smartphone className="w-3 h-3" />}
                {m.role}
              </span>

              {isManager && m.role === 'operator' && (
                <button
                  type="button"
                  onClick={() => handleDeleteOperator(m)}
                  disabled={deletingId === m.id}
                  title="Remove operator access"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}




// 'use client';

// import { useEffect, useState } from 'react';
// import { Users, UserPlus, Shield, Smartphone } from 'lucide-react';

// interface TeamMember {
//   id: string;
//   full_name: string;
//   role: string;
//   created_at: string;
// }

// interface Props {
//   organizationId: string;
//   isManager: boolean;
// }

// export default function TeamOperatorsPanel({ organizationId, isManager }: Props) {
//   const [members, setMembers] = useState<TeamMember[]>([]);
//   const [fullName, setFullName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [creating, setCreating] = useState(false);
//   const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

//   async function loadTeam() {
//     const res = await fetch(`/api/operators?orgId=${organizationId}`);
//     const json = await res.json();
//     if (json.operators) setMembers(json.operators);
//   }

//   useEffect(() => {
//     if (organizationId) loadTeam();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [organizationId]);

//   async function handleAddOperator(e: React.FormEvent) {
//     e.preventDefault();
//     setCreating(true);
//     setStatusMsg(null);

//     const res = await fetch('/api/operators', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ fullName, email, password, organizationId }),
//     });
//     const json = await res.json();
//     setCreating(false);

//     if (!res.ok) {
//       setStatusMsg({ type: 'err', text: json.error || 'Could not create operator.' });
//       return;
//     }

//     setStatusMsg({ type: 'ok', text: `Operator "${fullName}" created! They can now sign in on the Flutter app.` });
//     setFullName('');
//     setEmail('');
//     setPassword('');
//     await loadTeam();
//   }

//   return (
//     <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
//       <div className="flex items-center justify-between">
//         <div>
//           <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
//             <Users className="w-5 h-5 text-blue-700" /> Packhouse Team &amp; Mobile Operators
//           </h3>
//           <p className="text-xs text-slate-500 mt-0.5">
//             Create Flutter scanner logins for warehouse operators under your organization.
//           </p>
//         </div>
//         <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-800">
//           {members.length} Active Staff
//         </span>
//       </div>

//       {isManager && (
//         <form onSubmit={handleAddOperator} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
//           {statusMsg && (
//             <div className={`p-2.5 rounded-lg text-xs font-semibold ${statusMsg.type === 'ok' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
//               {statusMsg.text}
//             </div>
//           )}

//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//             <input
//               type="text"
//               required
//               value={fullName}
//               onChange={(e) => setFullName(e.target.value)}
//               placeholder="Operator Name (e.g. Bilal)"
//               className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm"
//             />
//             <input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="operator@packhouse.com"
//               className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm"
//             />
//             <input
//               type="password"
//               minLength={6}
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Temp Password (6+ chars)"
//               className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={creating}
//             className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl"
//           >
//             <UserPlus className="w-4 h-4" />
//             {creating ? 'Creating Login...' : 'Create Mobile Operator Account'}
//           </button>
//         </form>
//       )}

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
//         {members.map((m) => (
//           <div key={m.id} className="p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
//             <div>
//               <p className="text-sm font-bold text-slate-900">{m.full_name}</p>
//               <p className="text-[11px] text-slate-500">Joined {new Date(m.created_at).toLocaleDateString()}</p>
//             </div>
//             <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${m.role === 'manager' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
//               {m.role === 'manager' ? <Shield className="w-3 h-3" /> : <Smartphone className="w-3 h-3" />}
//               {m.role}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
