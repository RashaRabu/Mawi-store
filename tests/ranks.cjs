const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = ['config.js','pricing.js'].map(f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8')).join('\n');
const {catalog, quote, STORE, canUpgradeRank}=vm.runInNewContext(source+'\n;({catalog,quote,STORE,canUpgradeRank})');
const keys=['shards','money','common','primus','nemesis','baldwin','spawner'];
const tiers=[
  ['crocs',20000,12,5,72, [2000,500000,2,0,0,0,0]],
  ['nike',50000,16,8,72, [5000,1000000,4,1,0,0,0]],
  ['dior',70000,20,12,72, [7500,1500000,6,2,1,0,0]],
  ['rolex',100000,25,16,48, [12000,2000000,8,3,2,1,0]],
  ['gucci',150000,35,20,48, [20000,3000000,10,4,3,2,1]],
  ['mawi',200000,50,30,48, [30000,5000000,15,5,5,3,2]]
];
const all=catalog(Date.parse('2026-12-24T12:00:00+07:00'));
const get=id=>all.find(p=>p.id===id);
const rewards=q=>keys.map(key=>Object.fromEntries(q.rewards)[key]||0);
assert.equal(all.filter(p=>p.id==='custom').length,1);
assert.equal(all.filter(p=>p.shardPerMenit).length,1);
const custom=get('custom');
assert.equal(STORE.upgradeRank,false);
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
assert.equal(custom.commands.join(','),'/near');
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
  assert.equal(quote(custom,1,id).rewards.length,0);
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
assert.equal(quote(get('custom')).rewards.length,0);
console.log('Upgrades disabled by default. Regular prices, promos and 21 opt-in upgrades passed.');
