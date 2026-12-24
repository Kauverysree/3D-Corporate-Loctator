// Stand-in for the claude.ai page services, so the app runs on any computer.
// Buildings are read from data/buildings.json the first time, then kept in this
// browser's local storage. Admin saves stay in this browser only.
// Plan upload storage and AI plan reading are not available here.
(() => {
  const KEY = 'facility-explorer-buildings';
  let docs = null;
  const subs = [];
  const load = async () => {
    if (docs) return docs;
    try { docs = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { docs = null; }
    if (!docs) {
      const r = await fetch('data/buildings.json', { cache: 'no-store' });
      docs = r.ok ? await r.json() : {};
    }
    return docs;
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(docs)); } catch {} };
  const snap = () => ({
    empty: !Object.keys(docs).length,
    metadata: { fromCache: false },
    docs: Object.entries(docs).map(([id, d]) => ({ id, exists: true, data: () => JSON.parse(JSON.stringify(d)) }))
  });
  const fire = () => setTimeout(() => subs.forEach(f => f(snap())), 0);
  const db = {
    collection: () => ({ onSnapshot: (next) => { subs.push(next); load().then(fire); return () => {}; } }),
    doc: (path) => {
      const id = String(path).split('/')[1];
      return {
        set: async (d) => { await load(); docs[id] = JSON.parse(JSON.stringify(d)); save(); fire(); },
        delete: async () => { await load(); delete docs[id]; save(); fire(); }
      };
    }
  };
  window.claude = { use: async (name) => (name === 'db' ? db : null) };
  // Starts again from data/buildings.json: run resetFacilityData() in the browser console.
  window.resetFacilityData = () => { localStorage.removeItem(KEY); location.reload(); };
})();
