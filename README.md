# MawiSMP Store

Toko HTML, CSS dan JavaScript tanpa instalasi. Buka `index.html` di browser atau terbitkan isi folder utama di hosting statis.

## Mengatur toko

Edit [config.js](config.js), simpan, lalu publikasikan ulang ke hosting yang digunakan. Perubahan di GitHub dan Sites perlu disinkronkan saat rilis. File konfigurasi ikut dibaca pengunjung. Jangan simpan token atau password.

- **Diskon** — Isi angka 0 sampai 100. Jika `semua` 10, `ranks` 20 dan `diskon` Nike 30, harga Nike Rp50.000 menjadi Rp35.000. Potongan terbesar berlaku satu kali. Gunakan `mulai` dan `selesai` untuk membatasi periode. Kosong berarti tanpa batas. Banner Christmas dan halaman Ranks menampilkan diskon efektif untuk rank permanen. Jika angkanya berbeda, label menampilkan potongan tertinggi dengan kata “hingga”. Untuk mengakhiri diskon per produk, kembalikan nilai `diskon` pada masing-masing rank ke 0 atau tetapkan waktu `selesai` di pengaturan diskon. Jadwal flash sale diatur terpisah.
- **Upgrade rank** aktif untuk rank permanen, termasuk gift. Toko menghitung selisih harga reguler, menerapkan diskon rank tujuan lalu menampilkan selisih bonus positif. MawiStat memeriksa grup penerima saat checkout. Admin wajib memastikan kepemilikan dan status permanen di LuckPerms, terutama untuk grup Custom. Atur `upgradeRank` ke `false` untuk menonaktifkannya. Pesanan upgrade lama akan dikeluarkan dari keranjang.
- **Flash sale** — Sesuaikan periode WIB pada `event`. Harga promo sudah final. Saat promo berakhir, produk sementara keluar dari keranjang. Rank permanen tetap tersedia. Ubah `aktif` menjadi false untuk menonaktifkan event. Bonus pembelian rank permanen tidak otomatis dijanjikan pada promo 30 hari. Tambahkan `bonusBeli` pada entri promo jika sudah ditentukan.
- **Custom** — Tier permanen tertinggi seharga Rp300.000. Custom mewarisi fitur dan command sebelumnya. Atur akses tanpa batas di `unlimited`, semua kit di `semuaKit` dan 20 Shards per menit di `shardPerMenit`. Bonus satu kali di `bonusBeli` berisi 30.000 Shards, $7.500.000 Money, 20 Common Key, 8 Primus Key, 7 Nemesis Key, 5 Baldwin Key dan 3 Spawner Key. Jumlah Shards sama dengan Mawi.
- **Keys** — Edit `hargaKeyReguler` sekali untuk mengatur harga Baldwin, Nemesis dan Primus. Spawner memakai `kelipatan: 2` dan `harga: 5000` untuk setiap dua key. Jumlah di keranjang dan WhatsApp selalu menyatakan banyaknya key. Untuk crate baru, salin satu objek di `keys` dan ubah id, nama, harga, daftar paket dan bonus. Gunakan id unik berisi huruf kecil dan angka. Untuk harga satuan murni, kosongkan paket menjadi `[]`. Paket digabung agar pembeli mendapat harga termurah untuk jumlah persis yang dipilih. Bonus `[[5,1],[10,3]]` memberi satu key gratis saat membeli 5–9, lalu tiga key gratis mulai 10. Aturan bonus berlaku per penerima.
- **Terlaris** — Isi `terjual` dengan total penjualan terbayar per produk. Nilai positif tertinggi di katalog aktif mendapat tulisan “Paling banyak di beli”. Jika seri, semua produk dengan nilai tertinggi mendapat label.
- **Foto** — Unggah gambar produk WebP ke `galery/webp/` atau logo PNG ke `galery/png/` dan masukkan lokasi relatif di `covers` (banner 16:9), `foto` (produk), `kit` (isi kit), `footerLogo`, `logo` atau `background`. Gunakan nama file persis, termasuk huruf besar dan kecil. Lihat [cara memasang satu atau beberapa foto kit](galery/kit/README.md).
- **Shards** — Harga berlaku untuk satu paket berisi jumlah dasar ditambah bonus.

## Benefit rank

Edit `ranks` di `config.js`. Commands dan fitur baru ditambahkan ke tier sebelumnya. Limit, cooldown kit, serta `bonusBeli` adalah angka total tiap rank. Hanya satu rank permanen per penerima di keranjang agar bonus tidak dihitung dua kali. Common Key merupakan bonus tersendiri dan tidak dijual di katalog.

Toko menghitung estimasi dan menyusun pesan WhatsApp. Admin memeriksa riwayat bonus satu kali. Pengaturan permission, kit, cooldown, Shards per menit dan bonus di Minecraft tetap dikelola di server. Jalankan `node tests/ranks.cjs` untuk memeriksa harga pembelian biasa serta kedua mode upgrade.

## Cek rank

Toko membaca grup terbaru melalui `STORE.statsUrl` dengan `view=rank&player=NamaPlayer`. Tombol Upgrade memakai akun yang tersimpan atau meminta nickname dan edisi. Gift mengecek penerima saat nama atau edisi berubah. Keranjang mengecek ulang saat checkout. Pembeli tidak memilih rank asal sendiri. Gunakan `rankCheck.grup` untuk alias LuckPerms. Jika data lebih lama dari 30 menit atau grup tidak dikenal, admin memeriksa rank lewat WhatsApp. Nominal di toko masih estimasi.

## Pemrosesan pesanan

Login hanya menyimpan nickname dan edisi di browser. Pilih Logout di perangkat bersama. Keranjang tetap tersimpan sampai item dihapus. Tombol checkout menyiapkan pesan WhatsApp yang dikirim pembeli. Konfirmasi nominal, promo, rank lama, penerima dan pembayaran di sisi admin sebelum menyerahkan produk. Isi pesan dapat diedit. Pemeriksaan rank tidak melakukan autentikasi Minecraft atau memverifikasi pembayaran.

Empat banner kategori dan latar gua es di folder `galery` adalah versi WebP 1280 × 720 yang digelapkan dari referensi MawiSMP. Atur lokasinya di `covers` dan `background` di `config.js`. Logo katak di header berasal dari Website-server milik RashaRabu. Gambar rank, Shards, dan key berasal dari WebP.zip. Untuk mengganti warna key, ubah `foto` di `config.js`. Baldwin memakai Key-8, Nemesis Key-1, Primus Key-3, dan Spawner Key-6. Logo footer ada di `galery/png/MawiSMP.png`. Font Poppins menggunakan SIL Open Font License di assets/OFL.txt.

## Statistik MawiSMP

Profil dan leaderboard membaca API MawiStat melalui `STORE.statsUrl`. Gunakan URL API lengkap dan set `STORE_ORIGIN` di Worker jika domain toko terpisah. Jangan taruh SYNC_KEY di frontend.

Pencarian leaderboard mencakup semua halaman kategori, termasuk pemain Java offline-mode yang sudah tersinkron. Pilih nama untuk membuka profil, membandingkan dua pemain, melihat syarat badge, atau menyimpan Player Card PNG. Browser yang mendukung berbagi berkas juga menampilkan tombol Bagikan.

### Skin dan selebrasi podium

Model Slim menggunakan lengan selebar 3 piksel, sedangkan Classic memakai 4 piksel. Renderer mendahulukan metadata model untuk skin modern. Jika MawiStat hanya mengirim hash, renderer memeriksa area kosong tekstur lengan. Skin lama 64×32 selalu memakai Classic. Jalankan `node tests/skins.cjs` untuk menguji kedua model.

Selebrasi tiga besar diputar saat membuka atau mengganti kategori dan periode vote. Pencarian dan perpindahan halaman daftar tidak mengulanginya. Podium Team memakai skin pemain dengan poin Overall tertinggi dari setiap tim. Preferensi kurangi gerakan di perangkat mematikan selebrasi otomatis.

### Sorotan dan profil

- **Top Gainer** membandingkan saldo bersih hari ini. Champions mencakup pekan ini dan pekan lalu. Laporan menghitung kill, death, total saldo tersinkron dan pemain baru berdasarkan First Join. Hari serta bulan mengikuti WIB, pekan dimulai Senin.
- **Peringkat kamu** di bawah daftar memakai akun yang tersimpan. Target adalah nilai pemain terdekat yang lebih tinggi. Tekan Perbarui untuk mengambil data terbaru, termasuk waktu sinkronisasi.
- **Server Wrapped** membandingkan catatan bulan berjalan dan bulan sebelumnya. Rekor kill streak, streak aktif dan First Join memerlukan plugin MawiStat 0.3.5. Riwayat lama yang belum tercatat tidak direkonstruksi.
- Gaya bermain mengikuti peringkat terbaik bernilai positif. Urutan saat seri adalah Fighter, Collector, Merchant, Grinder, Supporter. Gelar dipilih dari statistik terbaru dalam urutan PvP Demon (100 kill dan K/D 2), Shard Collector (10.000), The Millionaire ($1M), Veteran (100 jam), Loyal Voter (10 vote), First Blood (1 kill) dan Newcomer.
