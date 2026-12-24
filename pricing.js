// Hitung ulang dari katalog tiap kali keranjang dibuka atau checkout.
function available(period, now = Date.now()) {
  return (!period.mulai || now >= Date.parse(period.mulai)) &&
    (!period.selesai || now < Date.parse(period.selesai));
}
function catalog(now = Date.now()) {
  const event = STORE.event;
  const offers = event.aktif && available(event, now) ? event.promo.map(p => ({
    ...STORE.ranks.find(r => r.id === p.rank), ...p, flash: true
  })) : [];
  return [
    ...[...offers, ...STORE.ranks, STORE.custom].map(p => ({...p, type:'ranks'})),
    ...STORE.shards.map(p => ({...p, type:'shards', nama:(p.jumlah+p.bonus).toLocaleString('id-ID')+' Shards'})),
    ...STORE.keys.map(p => ({...p, type:'keys', nama:p.nama+' Key'}))
  ];
}
function discount(p, now = Date.now()) {
  const d = STORE.diskon;
  return p.flash || p.harga == null || !available(d,now) ? 0 :
    Math.min(100, Math.max(0, d.semua, d[p.type], p.diskon || 0));
}
function keyPrice(p, qty) {
  // Kombinasi paket termurah untuk jumlah persis yang dipilih.
  const costs = [0];
  for(let i=1; i<=qty; i++) {
    let cost = costs[i-1] + p.harga;
    for(const [amount, price] of p.paket) {
      if(amount <= i) cost = Math.min(cost, costs[i-amount]+price);
    }
    costs.push(cost);
  }
  return costs[qty];
}
function quote(p, qty=1, from='', now=Date.now()) {
  if(!Number.isInteger(qty) || qty<1 || qty>999 || (p.type==='ranks' && qty!==1)) throw Error('Jumlah tidak valid');
  let base = p.harga*qty, bonus = 0;
  if(from) {
    const ranks = STORE.ranks.map(r=>r.id);
    if(!ranks.includes(from) || ranks.indexOf(from)>=ranks.indexOf(p.id)) throw Error('Upgrade tidak valid');
    base -= STORE.ranks.find(r=>r.id===from).harga;
  }
  if(p.type==='keys') {
    base = keyPrice(p,qty);
    bonus = p.bonus.filter(([n])=>n<=qty).sort((a,b)=>b[0]-a[0])[0]?.[1] || 0;
  }
  const pct = discount(p,now);
  return {base, pct, total:Math.round(base*(100-pct)/100), bonus};
}
