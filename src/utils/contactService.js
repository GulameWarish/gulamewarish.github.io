// Dual Contact Delivery Service: Web3Forms (Email) + Supabase (Database)

const WEB3FORMS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || '0430f254-680c-481e-b45d-15413b60b6bc';
const SUPABASE_URL = (
  import.meta.env.VITE_SUPABASE_URL || 'https://znqpgiqxstdxijgwaddl.supabase.co'
).replace(/\/+$/, '');
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_XQyjNz0pDydkET_EcK-kyQ_ClnyDq4c';

export function getServiceStatus() {
  return {
    web3forms: Boolean(WEB3FORMS_KEY),
    supabase: Boolean(SUPABASE_URL && SUPABASE_ANON_KEY),
  };
}

async function sendViaWeb3Forms({ name, email, message }) {
  if (!WEB3FORMS_KEY) {
    return { skipped: true, ok: false };
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `Portfolio Inquiry from ${name} — GW.OS`,
      from_name: 'Gulame Warish Portfolio (GW.OS)',
      name,
      email,
      message,
    }),
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Web3Forms request failed');
  }
  return { skipped: false, ok: true };
}

async function saveToSupabase({ name, email, message }) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return { skipped: true, ok: false };
  }

  const headers = {
    'Content-Type': 'application/json',
    apikey: SUPABASE_ANON_KEY,
    Prefer: 'return=minimal',
  };

  // Legacy JWT anon keys (eyJ...) also use Authorization Bearer; sb_publishable_* uses apikey only
  if (SUPABASE_ANON_KEY.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name,
      email,
      message,
      source: 'gulamewarish.github.io',
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `Supabase error (${res.status})`);
  }
  return { skipped: false, ok: true };
}

export async function submitContactMessage(payload) {
  const [web3Result, supaResult] = await Promise.allSettled([
    sendViaWeb3Forms(payload),
    saveToSupabase(payload),
  ]);

  const emailSent =
    web3Result.status === 'fulfilled' && web3Result.value.ok === true;
  const dbSaved =
    supaResult.status === 'fulfilled' && supaResult.value.ok === true;

  const errors = [];
  if (web3Result.status === 'rejected') errors.push(web3Result.reason?.message);
  if (supaResult.status === 'rejected') errors.push(supaResult.reason?.message);

  if (!emailSent && !dbSaved && errors.length > 0) {
    throw new Error(errors.join(' | '));
  }

  return {
    emailSent,
    dbSaved,
    configured: emailSent || dbSaved,
  };
}
