// Cloudflare Worker khusus MawiStat 0.2.1. Binding D1: DB. Secret: SYNC_KEY.
// STORE_ORIGIN opsional jika domain toko berubah. Jangan simpan kunci di file ini.
const storeOrigin = 'https://mawi-smp-store.useloom-4431.chatgpt.site';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = {
      'Access-Control-Allow-Origin': env.STORE_ORIGIN || storeOrigin,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    };
    const fail = (status, error) => Response.json({error}, {headers, status});
    if (url.pathname !== '/api/stats') return fail(404, 'Gunakan /api/stats');
    if (!env.DB || !env.SYNC_KEY || env.SYNC_KEY.length < 32)
      return fail(503, 'Periksa binding DB dan secret SYNC_KEY');

    if (request.method === 'POST') {
      if (request.headers.get('Authorization') !== 'Bearer ' + env.SYNC_KEY)
        return fail(401, 'Kunci sinkronisasi salah');
      const rows = await request.json().catch(()=>null);
      if (!Array.isArray(rows) || !rows.length || rows.length > 40 ||
          !rows.every(p => p && typeof p.id==='string' && /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(p.id)
            && typeof p.name==='string' && p.name.length>0 && p.name.length<=64
            && Number.isSafeInteger(p.updated) && p.updated>0
            && (p.rank==null || typeof p.rank==='string' && p.rank.length<=96)))
        return fail(400, 'Format data pemain tidak sesuai');
      const statement = env.DB.prepare(
        'INSERT INTO store_ranks(id,name,rank,updated) VALUES(?,?,?,?) ' +
        'ON CONFLICT(id) DO UPDATE SET name=excluded.name, rank=excluded.rank, updated=excluded.updated ' +
        'WHERE excluded.updated > store_ranks.updated'
      );
      await env.DB.batch(rows.map(p=>statement.bind(p.id,p.name,p.rank?.trim()||null,p.updated)));
      return new Response(null, {status:204,headers});
    }
    if (request.method !== 'GET') return fail(405,'Metode tidak didukung');
    const name = url.searchParams.get('player')?.trim();
    if (!name || name.length>64) return fail(400,'Gunakan /api/stats?player=NamaPlayer');
    const {results} = await env.DB.prepare(
      'SELECT name, rank, updated FROM store_ranks WHERE name = ? LIMIT 2'
    ).bind(name).all();
    if (!results.length) return fail(404,'Pemain belum tersinkron');
    if (results.length>1) return fail(409,'Nama tidak unik, perlu cek admin');
    return Response.json(results[0],{headers});
  }
};
