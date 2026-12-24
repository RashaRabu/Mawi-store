// Edit file ini untuk memperbarui toko. Semua harga dalam rupiah, tanpa titik.
// File bersifat publik. Jangan simpan kata sandi atau token di sini.
// Satu daftar harga untuk Baldwin, Nemesis dan Primus.
const hargaKeyReguler = {
  harga: 5000,
  paket: [[2,10000],[4,15000],[10,30000],[30,80000]]
};

const STORE = {
  whatsapp: '628892910155',
  ip: 'mawi.my.id',
  // URL publik API MawiStat, misalnya https://stats.example.org/api/stats.
  // Kosong = minta admin memeriksa rank di WhatsApp sebelum pembayaran.
  // Isi prefixBedrock sesuai Floodgate, misalnya '.'. null = belum diketahui.
  rankCheck: {
    url: '', prefixBedrock: null, tanpaRank: ['default'],
    // Alias nama grup LuckPerms ke id rank. Contoh { vip: 'nike' }.
    grup: {}, usiaMaksimalMenit: 30
  },
  discord: 'https://discord.gg/YqySJJdHNE',
  channel: 'https://whatsapp.com/channel/0029Vb8rqxECxoAzdPUHIM1Q',
  vote: 'https://minecraft-mp.com/server/363944/vote/',
  logo: 'assets/frog.jpg',
  background: 'galery/background.webp',
  footerLogo: '', // misalnya 'assets/mawismp.png'
  // Ganti salah satu dengan lokasi foto 16:9. Kosong = ilustrasi bawaan.
  covers: {
    ranks: 'galery/ranks.webp',
    shards: 'galery/shards.webp',
    keys: 'galery/keys.webp',
    leaderboard: 'galery/leaderboard.webp'
  },

  // Potongan terbesar yang berlaku menang. Contoh Nike 30, ranks 20, semua 10 = 30%.
  // Angka 0 mematikan diskon. Tanggal kosong berarti tidak ada batas waktu.
  diskon: { semua: 0, ranks: 0, shards: 0, keys: 0, mulai: '', selesai: '' },

  // Flash sale terpisah dari diskon di atas. Harga final, tanpa diskon tambahan.
  event: {
    aktif: true, judul: 'CHRISTMAS SALE!',
    mulai: '2026-12-01T00:00:00+07:00', selesai: '2027-01-01T00:00:00+07:00',
    promo: [
      { id: 'gucci30', rank: 'gucci', hari: 30, harga: 50000, terjual: 0 },
      { id: 'mawi30', rank: 'mawi', hari: 30, harga: 60000, terjual: 0 }
    ]
  },

  // Isi terjual sesuai transaksi lunas. Produk dengan angka tertinggi dapat label.
  // Urutkan dari tier terendah. Commands dan fitur ditambahkan ke tier sebelumnya.
  // Limit, cooldown, laju playtime, dan bonus pembelian adalah total per rank.
  // Kit: masukkan path gambar, misalnya 'assets/kit-crocs.png'.
  menitAktif: 120,
  ranks: [
    { id: 'crocs', nama: 'Crocs', harga: 20000, diskon: 0, terjual: 0, warna: '#b8ff00',
      limit: { auction: 12, order: 12, sethome: 5 },
      commands: ['/craft','/ec','/hat'],
      fitur: ['Exclusive Prefix','Exclusive Nickname Color','Exclusive Armor Trim','Purchase & Upgrade Broadcast'],
      foto: '', kit: '', cooldownJam: 72, shardPerMenit: 0,
      bonusBeli: { shards: 2000, money: 500000, common: 2 } },
    { id: 'nike', nama: 'Nike', harga: 50000, diskon: 0, terjual: 0, warna: '#ffe600',
      limit: { auction: 16, order: 16, sethome: 8 },
      commands: ['/feed','/loom','/stonecutter'], fitur: [],
      foto: '', kit: '', cooldownJam: 72, shardPerMenit: 0,
      bonusBeli: { shards: 5000, money: 1000000, common: 4, primus: 1 } },
    { id: 'dior', nama: 'Dior', harga: 70000, diskon: 0, terjual: 0, warna: '#ff77b8',
      limit: { auction: 20, order: 20, sethome: 12 },
      commands: ['/anvil','/grindstone'], fitur: [],
      foto: '', kit: '', cooldownJam: 72, shardPerMenit: 1,
      bonusBeli: { shards: 7500, money: 1500000, common: 6, primus: 2, nemesis: 1 } },
    { id: 'rolex', nama: 'Rolex', harga: 100000, diskon: 0, terjual: 0, warna: '#00ff95',
      limit: { auction: 25, order: 25, sethome: 16 },
      commands: ['/smithingtable'], fitur: [],
      foto: '', kit: '', cooldownJam: 48, shardPerMenit: 3,
      bonusBeli: { shards: 12000, money: 2000000, common: 8, primus: 3, nemesis: 2, baldwin: 1 } },
    { id: 'gucci', nama: 'Gucci', harga: 150000, diskon: 0, terjual: 0, warna: '#ff872a',
      limit: { auction: 35, order: 35, sethome: 20 },
      commands: ['/repair'], fitur: ['Akses Colored Chat','Exclusive Particles'],
      foto: '', kit: '', cooldownJam: 48, shardPerMenit: 6,
      bonusBeli: { shards: 20000, money: 3000000, common: 10, primus: 4, nemesis: 3, baldwin: 2, spawner: 1 } },
    { id: 'mawi', nama: 'Mawi', harga: 200000, diskon: 0, terjual: 0, warna: '#00d9ff',
      limit: { auction: 50, order: 50, sethome: 30 },
      commands: ['/repair all'], fitur: ['Exclusive Join Message','Exclusive Join Sound','Priority Join'],
      foto: '', kit: '', cooldownJam: 48, shardPerMenit: 10,
      bonusBeli: { shards: 30000, money: 5000000, common: 15, primus: 5, nemesis: 5, baldwin: 3, spawner: 2 } }
  ],
  // Isi harga untuk menjual langsung. null = konsultasi ke admin.
  custom: { id: 'custom', nama: 'Custom', harga: null, durasi: 'Sesuai kesepakatan', diskon: 0, terjual: 0,
    warna: '#c998ff', fitur: ['Nama, fitur dan durasi rank dibahas dengan admin.'], foto: '', kit: '', cooldown: null },

  shards: [
    { id: 's400', jumlah: 400, bonus: 0, harga: 5000, diskon: 0, terjual: 0, foto: 'assets/shard400.png' },
    { id: 's2500', jumlah: 2500, bonus: 0, harga: 25000, diskon: 0, terjual: 0, foto: 'assets/shard2500.png' },
    { id: 's25k', jumlah: 20000, bonus: 5000, harga: 100000, diskon: 0, terjual: 0, foto: 'assets/shard25000.png' },
    { id: 's80k', jumlah: 40000, bonus: 40000, harga: 200000, diskon: 0, terjual: 0, foto: 'assets/shard80000.png' }
  ],
  // Duplikat baris untuk crate baru. Gunakan id unik. Paket = [jumlah, harga total].
  // Bonus = [minimal jumlah, key gratis]. Hanya ambang tertinggi yang berlaku.
  // Contoh bonus: [[5,1],[10,3]]. Biarkan [] jika belum ada bonus.
  // Harga berlaku untuk satu kelipatan. Spawner dijual per 2 key.
  keys: [
    { id: 'baldwin', nama: 'Baldwin', ...hargaKeyReguler, warna: '#75d9ff',
      diskon: 0, terjual: 0, foto: '', bonus: [] },
    { id: 'nemesis', nama: 'Nemesis', ...hargaKeyReguler, warna: '#f46168',
      diskon: 0, terjual: 0, foto: '', bonus: [] },
    { id: 'primus', nama: 'Primus', ...hargaKeyReguler, warna: '#ffba47',
      diskon: 0, terjual: 0, foto: '', bonus: [] },
    { id: 'spawner', nama: 'Spawner', kelipatan: 2, harga: 5000, paket: [], warna: '#bd91ff',
      diskon: 0, terjual: 0, foto: '', bonus: [] }
  ]
};
