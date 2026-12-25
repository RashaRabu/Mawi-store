# MawiSMP Store

Toko HTML, CSS dan JavaScript tanpa instalasi. Buka `index.html` di browser atau terbitkan isi folder utama di hosting statis.

## Mengatur toko

Edit [config.js](config.js), simpan, lalu publikasikan ulang ke hosting yang digunakan. Perubahan di GitHub dan Sites perlu disinkronkan saat rilis. File konfigurasi ikut dibaca pengunjung. Jangan simpan token atau password.

- **Diskon** — Isi angka 0 sampai 100. Jika `semua` 10, `ranks` 20 dan `diskon` Nike 30, harga Nike Rp50.000 menjadi Rp35.000. Potongan terbesar berlaku satu kali. Gunakan `mulai` dan `selesai` untuk membatasi periode. Kosong berarti tanpa batas. Harga tujuh rank sudah harga jual. Diskon awal 0%.
- **Upgrade** — Urutan array ranks menentukan tier. Harga upgrade dihitung dari selisih harga normal, lalu mendapat diskon rank tujuan. Contoh Nike ke Dior tanpa diskon adalah Rp20.000. Selisih bonusnya 2.500 Shards, $500.000 Money, 2 Common Key, 1 Primus Key, dan 1 Nemesis Key. Admin perlu memeriksa kepemilikan rank permanen dan riwayat bonus sebelum menyerahkan item.
- **Flash sale** — Sesuaikan periode WIB pada `event`. Harga promo sudah final. Saat promo berakhir, produk sementara keluar dari keranjang. Rank permanen tetap tersedia. Ubah `aktif` menjadi false untuk menonaktifkan event. Bonus pembelian rank permanen tidak otomatis dijanjikan pada promo 30 hari. Tambahkan `bonusBeli` pada entri promo jika sudah ditentukan.
- **Custom** — Tier permanen tertinggi seharga Rp300.000. Upgrade dari Mawi seharga Rp100.000 sebelum diskon. Custom mewarisi fitur dan command sebelumnya. Atur akses tanpa batas di `unlimited`, semua kit di `semuaKit` dan 20 Shards per menit di `shardPerMenit`. Bonus pembelian satu kali untuk Custom belum ditentukan.
- **Keys** — Edit `hargaKeyReguler` sekali untuk mengatur harga Baldwin, Nemesis dan Primus. Spawner memakai `kelipatan: 2` dan `harga: 5000` untuk setiap dua key. Jumlah di keranjang dan WhatsApp selalu menyatakan banyaknya key. Untuk crate baru, salin satu objek di `keys` dan ubah id, nama, harga, daftar paket dan bonus. Gunakan id unik berisi huruf kecil dan angka. Untuk harga satuan murni, kosongkan paket menjadi `[]`. Paket digabung agar pembeli mendapat harga termurah untuk jumlah persis yang dipilih. Bonus `[[5,1],[10,3]]` memberi satu key gratis saat membeli 5–9, lalu tiga key gratis mulai 10. Aturan bonus berlaku per penerima.
- **Terlaris** — Isi `terjual` dengan total penjualan terbayar per produk. Nilai positif tertinggi di katalog aktif mendapat tulisan “Paling banyak di beli”. Jika seri, semua produk dengan nilai tertinggi mendapat label.
- **Foto** — Unggah gambar produk WebP ke `galery/webp/` atau logo PNG ke `galery/png/` dan masukkan lokasi relatif di `covers` (banner 16:9), `foto` (produk), `kit` (isi kit), `footerLogo`, `logo` atau `background`. Gunakan nama file persis, termasuk huruf besar dan kecil. Lihat [cara memasang satu atau beberapa foto kit](galery/kit/README.md).
- **Shards** — Harga berlaku untuk satu paket berisi jumlah dasar ditambah bonus.

## Benefit rank

Edit `ranks` di `config.js`. Commands dan fitur baru ditambahkan ke tier sebelumnya. Limit, cooldown kit, serta `bonusBeli` adalah angka total tiap rank. Hanya satu rank permanen per penerima di keranjang agar bonus tidak dihitung dua kali. Common Key merupakan bonus tersendiri dan tidak dijual di katalog.

Toko menghitung estimasi dan menyusun pesan WhatsApp. Admin memeriksa riwayat bonus satu kali. Pengaturan permission, kit, cooldown, Shards per menit dan bonus di Minecraft tetap dikelola di server. Jalankan `node tests/ranks.cjs` untuk memeriksa harga dan selisih bonus seluruh pasangan tier.

## Cek rank

Ikuti [panduan MawiStat](setup-mawistat/README.md) untuk menghubungkan toko ke data grup LuckPerms. Web tetap dapat digunakan tanpa API dengan konfirmasi admin lewat WhatsApp.

## Pemrosesan pesanan

Login hanya menyimpan nickname dan edisi di browser. Pilih Logout di perangkat bersama. Keranjang tetap tersimpan sampai item dihapus. Tombol checkout menyiapkan pesan WhatsApp yang dikirim pembeli. Konfirmasi nominal, promo, rank lama, penerima dan pembayaran di sisi admin sebelum menyerahkan produk. Isi pesan dapat diedit. Pemeriksaan rank tidak melakukan autentikasi Minecraft atau memverifikasi pembayaran.

Empat banner kategori dan latar gua es di folder `galery` adalah versi WebP 1280 × 720 yang digelapkan dari referensi MawiSMP. Atur lokasinya di `covers` dan `background` di `config.js`. Logo katak di header berasal dari Website-server milik RashaRabu. Gambar rank, Shards, dan key berasal dari WebP.zip. Untuk mengganti warna key, ubah `foto` di `config.js`. Baldwin memakai Key-8, Nemesis Key-1, Primus Key-3, dan Spawner Key-6. Logo footer ada di `galery/png/MawiSMP.png`. Font Poppins menggunakan SIL Open Font License di assets/OFL.txt.
