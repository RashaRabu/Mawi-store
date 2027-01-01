const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = ['config.js','pricing.js'].map(f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8')).join('\n');
const {catalog, quote, STORE, canUpgradeRank, rankDiscountLabel}=vm.runInNewContext(source+'\n;({catalog,quote,STORE,canUpgradeRank,rankDiscountLabel})');
const keys=['shards','money','common','primus','nemesis','baldwin','spawner'];
const tiers=[
  ['crocs',20000,12,5,72, [2000,500000,2,0,0,0,0]],
  ['nike',50000,16,8,72, [5000,1000000,4,1,0,0,0]],
  ['dior',70000,20,12,72, [7500,1500000,6,2,1,0,0]],
  ['rolex',100000,25,16,48, [12000,2000000,8,3,2,1,0]],
  ['gucci',150000,35,20,48, [20000,3000000,10,4,3,2,1]],
  ['mawi',200000,50,30,48, [30000,5000000,15,5,5,3,2]]
];
const christmas=Date.parse('2026-12-24T12:00:00+07:00');
const sale=catalog(christmas);
assert.equal(rankDiscountLabel(sale,christmas),'Diskon 20% untuk semua rank permanen');
for(const p of sale) {
  const pct=p.type==='ranks' && !p.flash ? 20 : 0;
  const q=quote(p,undefined,'',christmas);
  assert.equal(q.pct,pct);
  assert.equal(q.total,Math.round(q.base*(100-pct)/100));
}
const mixed=sale.map(p=>p.id==='crocs'?{...p,diskon:35}:p);
assert.equal(rankDiscountLabel(mixed,christmas),'Diskon hingga 35% untuk rank permanen');
STORE.diskon.selesai=new Date(christmas).toISOString();
assert.equal(rankDiscountLabel(sale,christmas),'');
STORE.diskon.selesai='';
// Uji harga dasar dan upgrade tanpa potongan di salinan katalog pengujian.
const all=sale.map(p=>({...p,diskon:0}));
assert.equal(rankDiscountLabel(all,christmas),'');
const get=id=>all.find(p=>p.id===id);
const rewards=q=>keys.map(key=>Object.fromEntries(q.rewards)[key]||0);
assert.equal(all.filter(p=>p.id==='custom').length,1);
assert.equal(all.filter(p=>p.shardPerMenit).length,1);
const custom=get('custom');
const customBonus=[30000,7500000,20,8,7,5,3];
assert.deepEqual(rewards(quote(sale.find(p=>p.id==='custom'),1,'',christmas)),customBonus);
assert.equal(STORE.upgradeRank,true);
assert.equal(STORE.rankCheck.url,STORE.statsUrl);
assert.equal(quote(sale.find(p=>p.id==='nike'),1,'crocs',christmas).total,24000);
STORE.upgradeRank=false;
for(const p of all.filter(p=>p.type==='ranks')) {
  assert.equal(canUpgradeRank(p),false);
  assert.equal(quote(p).total,p.harga);
  for(const from of STORE.ranks) assert.throws(()=>quote(p,1,from.id),/tidak tersedia/);
}
// Uji juga jalur saat pemilik toko mengaktifkan kembali fitur ini.
STORE.upgradeRank=true;
assert.equal(custom.shardPerMenit,20);
assert.equal(custom.semuaKit,true);
assert.equal(custom.unlimited.join(','),'/home,/ah,/order');
assert.ok(get('mawi').commands.includes('/back'));
assert.ok(get('mawi30').commands.includes('/back'));
assert.equal(custom.commands.join(','),'/itemrename,/itemlore');
const gearSpecs = {
  crocs: ['Diamond','Coast','Emerald','II','II','II','II','III'],
  nike: ['Diamond','Sentry','Lapis','IV','III','III','IV','IV'],
  dior: ['Netherite','Spire','Amethyst','III','IV','IV','IV','V'],
  rolex: ['Netherite','Rib','Gold','IV','IV','IV','V','V'],
  gucci: ['Netherite','Ward','Redstone','IV','IV','IV','V','V'],
  mawi: ['Netherite','Silence','Amethyst','IV','IV','IV','V','V'],
  custom: ['Netherite','Eye','Gold','IV','IV','IV','V','V']
};
for(const p of sale.filter(p=>p.type==='ranks')) {
  const {material,trim,trimMaterial,enchant:e}=p.gear;
  assert.equal(p.kit, `galery/kit/${p.rank||p.id}.webp`);
  assert.deepEqual([material,trim,trimMaterial,e.protection,e.blast,e.feather,e.sharpness,e.efficiency],gearSpecs[p.rank||p.id]);
  assert.equal(p.cooldownJam,['crocs','nike','dior'].includes(p.id)?72:48);
  for(const photo of [].concat(p.kit).filter(Boolean))
    assert.ok(fs.existsSync(path.join(__dirname,'..',photo)), photo);
}
assert.equal(quote(custom).total,300000);
assert.throws(()=>quote(custom,1,'custom'));
assert.throws(()=>quote(custom,1,'mawi30'));
tiers.forEach(([id,price,limit,home,hours,bonus],i)=>{
  const p=get(id);
  assert.deepEqual([p.limit.auction,p.limit.order,p.limit.sethome,p.cooldownJam],
    [limit,limit,home,hours]);
  assert.equal(quote(p).total,price);
  assert.deepEqual(rewards(quote(p)),bonus);
  assert.equal(quote(custom,1,id).total,300000-price);
  assert.deepEqual(rewards(quote(custom,1,id)),customBonus.map((v,k)=>v-bonus[k]));
  assert.throws(()=>quote(p,1,'custom'));
  tiers.forEach(([from,cost,,,,previous],j)=>{
    if(j>=i) return assert.throws(()=>quote(p,1,from));
    const q=quote(p,1,from);
    assert.equal(q.total,price-cost);
    assert.deepEqual(rewards(q),bonus.map((n,k)=>n-previous[k]));
  });
});
for(const [id,price] of [['gucci30',50000],['mawi30',60000]]) {
  assert.equal(quote(get(id)).total,price);
  assert.equal(quote(get(id)).rewards.length,0);
  assert.throws(()=>quote(get(id),1,'crocs'));
}
assert.deepEqual(rewards(quote(custom)),customBonus);
assert.ok(!quote(custom,1,'mawi').rewards.some(([key])=>key==='shards'));
console.log('Christmas discount and banner labels passed. Upgrades enabled with discounted differences. Regular prices, promos and 21 upgrades passed.');

const misc=sale.filter(p=>p.type==='miscellaneous');
assert.deepEqual(Array.from(misc.slice(0,6),p=>quote(p).total),[10000,30000,15000,30000,50000,30000]);
assert.equal(misc.length,7);
const donation=misc.find(p=>p.nominal);
assert.equal(quote(donation,12345).total,12345);
assert.equal(quote(misc[5],2).total,60000);
for(const invalid of [0,-1,1.1,1000000000,NaN])assert.throws(()=>quote(donation,invalid));
assert.throws(()=>quote(donation,2000,'crocs'));
console.log('Miscellaneous prices and custom donations passed.');
