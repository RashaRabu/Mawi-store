# MawiSMP Store

Toko HTML, CSS dan JavaScript tanpa instalasi. Buka `index.html` di browser atau terbitkan isi folder utama di hosting statis.

## Mengatur toko

Edit [config.js](config.js), simpan, lalu publikasikan ulang ke hosting yang digunakan. Perubahan di GitHub dan Sites perlu disinkronkan saat rilis. File konfigurasi ikut dibaca pengunjung. Jangan simpan token atau password.

- **Diskon** — Isi angka 0 sampai 100. Jika `semua` 10, `ranks` 20 dan `diskon` Nike 30, harga Nike Rp100.000 menjadi Rp70.000. Potongan terbesar berlaku satu kali. Gunakan `mulai` dan `selesai` untuk membatasi periode. Kosong berarti tanpa batas. Atur `ranks` ke 0 untuk menghentikan diskon lama 50%.
- **Upgrade** — Urutan array ranks menentukan tier. Harga upgrade dihitung dari selisih harga normal, lalu mendapat diskon rank tujuan. Contoh Nike ke Dior dengan diskon 50% menjadi Rp25.000. Admin perlu memeriksa kepemilikan rank permanen.
- **Flash sale** — Sesuaikan periode WIB pada `event`. Harga promo sudah final. Saat promo berakhir, produk sementara keluar dari keranjang. Rank permanen tetap tersedia. Ubah `aktif` menjadi false untuk menonaktifkan event.
- **Custom** — Harga null membuka konsultasi WhatsApp. Ganti dengan angka untuk mengaktifkan keranjang. Setel durasi dan fitur sesuai kesepakatan.
- **Keys** — Edit `hargaKeyReguler` sekali untuk mengatur harga Baldwin, Nemesis dan Primus. Spawner memakai `kelipatan: 2` dan `harga: 5000` untuk setiap dua key. Jumlah di keranjang dan WhatsApp selalu menyatakan banyaknya key. Untuk crate baru, salin satu objek di `keys` dan ubah id, nama, harga, daftar paket dan bonus. Gunakan id unik berisi huruf kecil dan angka. Untuk harga satuan murni, kosongkan paket menjadi `[]`. Paket digabung agar pembeli mendapat harga termurah untuk jumlah persis yang dipilih. Bonus `[[5,1],[10,3]]` memberi satu key gratis saat membeli 5–9, lalu tiga key gratis mulai 10. Aturan bonus berlaku per penerima.
- **Terlaris** — Isi `terjual` dengan total penjualan terbayar per produk. Nilai positif tertinggi di katalog aktif mendapat tulisan “Paling banyak di beli”. Jika seri, semua produk dengan nilai tertinggi mendapat label.
- **Foto** — Unggah file ke folder `assets` dan masukkan lokasi relatif di `covers` (banner 16:9), `foto` (produk), `kit` (isi kit), `footerLogo`, `logo` atau `background`. Gunakan nama file persis, termasuk huruf besar dan kecil. Contoh `kit: 'assets/kit-crocs.png', cooldown: 7` untuk tujuh hari. Nilai null menampilkan “Belum ditentukan”.
- **Shards** — Harga berlaku untuk satu paket berisi jumlah dasar ditambah bonus.

## Cek rank

Ikuti [panduan MawiStat](setup-mawistat/README.md) untuk menghubungkan toko ke data grup LuckPerms. Web tetap dapat digunakan tanpa API dengan konfirmasi admin lewat WhatsApp.

## Pemrosesan pesanan

Login hanya menyimpan nickname dan edisi di browser. Pilih Logout di perangkat bersama. Keranjang tetap tersimpan sampai item dihapus. Tombol checkout menyiapkan pesan WhatsApp yang dikirim pembeli. Konfirmasi nominal, promo, rank lama, penerima dan pembayaran di sisi admin sebelum menyerahkan produk. Isi pesan dapat diedit. Pemeriksaan rank tidak melakukan autentikasi Minecraft atau memverifikasi pembayaran.

Data awal, logo katak, wallpaper dan gambar shards berasal dari Website-server milik RashaRabu. Ilustrasi kategori sementara mengikuti referensi. Font Poppins menggunakan SIL Open Font License di assets/OFL.txt.
