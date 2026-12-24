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
  background: 'assets/winter.png',
  footerLogo: '', // misalnya 'assets/mawismp.png'
  // Ganti salah satu dengan lokasi foto 16:9. Kosong = ilustrasi bawaan.
  covers: { ranks: '', shards: '', keys: '', leaderboard: '' },

  // Potongan terbesar yang berlaku menang. Contoh Nike 30, ranks 20, semua 10 = 30%.
  // Angka 0 mematikan diskon. Tanggal kosong berarti tidak ada batas waktu.
  diskon: { semua: 0, ranks: 50, shards: 0, keys: 0, mulai: '', selesai: '' },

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
  // Urutkan dari tier terendah. Fitur tiap tier ditambahkan ke fitur sebelumnya.
  // limit = [Auction, Home, Order]. Isi commands dan extras per baris rank.
  // bebasCooldown menambahkan catatan pada command yang sudah terbuka.
  // cooldown dalam hari. Contoh kit: 'assets/kit-nike.png', cooldown: 7.
  ranks: [
    { id: 'crocs', nama: 'Crocs', harga: 40000, diskon: 0, terjual: 0, warna: '#b8ff00',
      limit: [14,4,14], fitur: [], commands: ['/craft','/ec'],
      foto: '', kit: '', cooldown: null },
    { id: 'nike', nama: 'Nike', harga: 100000, diskon: 0, terjual: 0, warna: '#ffe600',
      limit: [20,6,20], fitur: ['Tanpa cooldown RTP'], commands: ['/hat','/trash','/nick'],
      foto: '', kit: '', cooldown: null },
    { id: 'dior', nama: 'Dior', harga: 150000, diskon: 0, terjual: 0, warna: '#ff77b8',
      limit: [26,8,26], fitur: [], commands: ['/feed'], bebasCooldown: ['/craft','/ec'],
      foto: '', kit: '', cooldown: null },
    { id: 'rolex', nama: 'Rolex', harga: 200000, diskon: 0, terjual: 0, warna: '#00ff95',
      limit: [32,14,32], fitur: ['FastBuy di Auction'], commands: ['/heal'], bebasCooldown: ['/feed'], extras: ['Dapat shards saat bermain'],
      foto: '', kit: '', cooldown: null },
    { id: 'gucci', nama: 'Gucci', harga: 300000, diskon: 0, terjual: 0, warna: '#ff872a',
      limit: [38,20,38], fitur: ['FastSell di Auction','RTP bypass'], commands: ['/repair'], bebasCooldown: ['/heal'],
      foto: '', kit: '', cooldown: null },
    { id: 'mawi', nama: 'Mawi', harga: 400000, diskon: 0, terjual: 0, warna: '#00d9ff',
      limit: [44,25,44], fitur: ['Bypass semua cooldown'], commands: ['/ptime','/pweather'], extras: ['Akses semua kit'],
      foto: '', kit: '', cooldown: null }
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
