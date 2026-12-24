(async () => {
  const FLAG = 'bp_seeded_v4';
  if (sessionStorage.getItem(FLAG)) return;

  const pickEntries = (raw) => {
    const obj = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return [];
    for (const k of ['storage', 'localStorage', 'keys', 'data', 'payload']) {
      const v = obj[k];
      if (v && typeof v === 'object' && !Array.isArray(v)) return Object.entries(v);
    }
    return Object.entries(obj);
  };

  try {
    const res = await fetch('./backup-asli.json', { cache: 'no-store' });
    if (!res.ok) return;
    const entries = pickEntries(await res.json());
    let wrote = false;

    for (const [key, val] of entries) {
      if (!key || val == null || key.startsWith('_')) continue;
      localStorage.setItem(key, typeof val === 'string' ? val : JSON.stringify(val));
      wrote = true;
    }

    if (wrote) {
      sessionStorage.setItem(FLAG, '1');
      location.reload();
    }
  } catch (e) {
    console.warn('Seed backup gagal:', e);
  }
})();
