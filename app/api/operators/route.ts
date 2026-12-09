
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orgId = searchParams.get('orgId');
  if (!orgId) return NextResponse.json({ operators: [] });

  const { data } = await supabaseAdmin
    .from('profiles')
    .select('id, full_name, role, created_at')
    .eq('organization_id', orgId)
    .order('created_at', { ascending: true });

  return NextResponse.json({ operators: data || [] });
}

export async function POST(request: Request) {
  try {
    const { fullName, email, password, organizationId } = await request.json();
    if (!fullName || !email || !password || !organizationId) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const { data: createdUser, error: authErr } = await supabaseAdmin.auth.admin.createUser({
      email: email.trim(),
      password,
      email_confirm: true,
    });

    if (authErr || !createdUser.user) {
      return NextResponse.json({ error: authErr?.message || 'Failed to create login.' }, { status: 400 });
    }

    const { error: profErr } = await supabaseAdmin.from('profiles').insert({
      id: createdUser.user.id,
      organization_id: organizationId,
      full_name: fullName.trim(),
      role: 'operator',
    });

    if (profErr) return NextResponse.json({ error: profErr.message }, { status: 400 });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { operatorId, organizationId } = await request.json();
    if (!operatorId || !organizationId) {
      return NextResponse.json({ error: 'Missing operator or organization ID.' }, { status: 400 });
    }

    // Verify target belongs to this organization and is an operator (never delete managers)
    const { data: target } = await supabaseAdmin
      .from('profiles')
      .select('id, role, organization_id')
      .eq('id', operatorId)
      .single();

    if (!target || target.organization_id !== organizationId || target.role !== 'operator') {
      return NextResponse.json({ error: 'Cannot delete this account.' }, { status: 403 });
    }

    await supabaseAdmin.from('profiles').delete().eq('id', operatorId);
    const { error: delAuthErr } = await supabaseAdmin.auth.admin.deleteUser(operatorId);

    if (delAuthErr) return NextResponse.json({ error: delAuthErr.message }, { status: 400 });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Delete failed' }, { status: 500 });
  }
}




// import { NextResponse } from 'next/server';
// import { createClient } from '@supabase/supabase-js';

// const supabaseAdmin = createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL!,
//   process.env.SUPABASE_SERVICE_ROLE_KEY!
// );

// export async function GET(request: Request) {
//   const { searchParams } = new URL(request.url);
//   const orgId = searchParams.get('orgId');
//   if (!orgId) return NextResponse.json({ operators: [] });

//   const { data } = await supabaseAdmin
//     .from('profiles')
//     .select('id, full_name, role, created_at')
//     .eq('organization_id', orgId)
//     .order('created_at', { ascending: true });

//   return NextResponse.json({ operators: data || [] });
// }

// export async function POST(request: Request) {
//   try {
//     const body = await request.json();
//     const { fullName, email, password, organizationId } = body;

//     if (!fullName || !email || !password || !organizationId) {
//       return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
//     }

//     // 1. Create Auth User without affecting manager's browser session
//     const { data: createdUser, error: authErr } = await supabaseAdmin.auth.admin.createUser({
//       email: email.trim(),
//       password,
//       email_confirm: true,
//     });

//     if (authErr || !createdUser.user) {
//       return NextResponse.json({ error: authErr?.message || 'Failed to create operator login.' }, { status: 400 });
//     }

//     // 2. Link Operator Profile to Manager's Organization
//     const { error: profErr } = await supabaseAdmin.from('profiles').insert({
//       id: createdUser.user.id,
//       organization_id: organizationId,
//       full_name: fullName.trim(),
//       role: 'operator',
//     });

//     if (profErr) {
//       return NextResponse.json({ error: profErr.message }, { status: 400 });
//     }

//     return NextResponse.json({ success: true });
//   } catch (err: any) {
//     return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
//   }
// }
