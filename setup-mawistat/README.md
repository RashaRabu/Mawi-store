# Pasang MawiStat untuk cek rank MawiSMP Store

Panduan ini untuk instalasi baru dengan akses ke panel server Minecraft dan akun Cloudflare. Paket memakai [MawiStat 0.2.1](https://github.com/RashaRabu/mawi-stat) dan satu Worker khusus rank. MySQL dan Pages tidak diperlukan untuk jalur ini.

**Jika MawiStat sudah terpasang**, cek `mawistat status` dan cadangkan folder plugin. Jika API sudah aktif, jangan menimpa endpoint atau memindahkan antrean lama ke tujuan baru. Plugin ini memakai satu endpoint. Pertahankan pengaturan yang sedang dipakai. API Pages bawaan bisa dipakai jika mengizinkan GET dari domain toko melalui CORS, tetapi juga memublikasikan UUID dan statistik. Worker di paket ini hanya menangani cek rank dan tidak melayani leaderboard.

## 1. Cek plugin Minecraft

1. Siapkan [PlaceholderAPI](https://www.spigotmc.org/resources/placeholderapi.6245/) dan [LuckPerms](https://luckperms.net/download) untuk server Paper atau turunannya. Cek apakah keduanya sudah ada dengan perintah `plugins` di Console.
2. Unduh [MawiStat.jar dari repo lu](https://github.com/RashaRabu/mawi-stat/raw/refs/heads/main/MawiStat.jar). Di Pterodactyl, unggah ke **Files → plugins** dan restart server. Gunakan satu versi JAR. Saat pertama dinyalakan server perlu akses ke Maven Central untuk mengunduh library. Repo menyebut versi ini masih uji, dibangun dengan Paper API 1.20.4. Kompatibilitas dengan Leaf 26.2 perlu diuji.
3. Saat satu pemain sedang online, ketik di Console tanpa garis miring. Ganti NamaPlayer dengan nama pemain sebenarnya.

```text
papi parse NamaPlayer %luckperms_primary_group_name%
```

Jika hasilnya masih berupa teks persen, jalankan perintah berikut lalu ulangi tes.

```text
papi ecloud download LuckPerms
papi reload
```

Lanjutkan setelah hasilnya berupa nama grup seperti `nike` atau `default`. Pastikan grup utama memang menunjukkan rank toko, terutama jika pemain juga punya grup staf.

## 2. Buat database rank

1. Buka [Cloudflare Dashboard](https://dash.cloudflare.com/). Pilih **D1 SQL Database → Create database**. Beri nama `mawi-ranks`.
2. Buka database itu, pilih **Console**. Salin dan jalankan isi [schema.sql](schema.sql). Jika panel hanya menerima satu perintah, jalankan bagian CREATE TABLE dahulu, kemudian CREATE INDEX.

## 3. Pasang Worker

1. Di **Workers & Pages**, buat **Worker** baru dari contoh Hello World dengan nama misalnya `mawi-rank`. Deploy contoh untuk membuka editor.
2. Di **Bindings**, tambahkan **D1 database**. Nama binding harus `DB`. Pilih `mawi-ranks`.
3. Di **Settings → Variables and Secrets** tambahkan **Secret** bernama `SYNC_KEY`. Pakai nilai acak minimal 32 karakter dari password manager. Simpan di tempat pribadi untuk langkah berikutnya.
4. Pilih **Edit code**, ganti semua kode contoh dengan isi [worker.js](worker.js). Klik **Deploy**. Salin alamat publik HTTPS Worker dari dashboard.
5. Akses `https://DOMAIN-WORKER/api/stats?player=NamaPlayer`. Sebelum sinkronisasi pertama, respons “Pemain belum tersinkron” wajar. Jika domain toko berubah, isi variabel Worker `STORE_ORIGIN` dengan origin toko tanpa garis miring di akhir, misalnya `https://shop.mawi.my.id`. Deploy ulang.

**Privasi.** Orang yang mengetahui nickname bisa melihat nama, grup utama, dan waktu sinkronisasi lewat endpoint publik. UUID digunakan di D1 untuk pembaruan, tidak dikembalikan ke toko. Plugin juga mengirim statistik vanilla ke Worker, tetapi Worker ini tidak menyimpannya. CORS mengatur akses browser dan tidak menjadikan endpoint privat.

## 4. Hubungkan server Minecraft

Di Pterodactyl buka **Files → plugins → MawiStat → config.yml**. Untuk pemasangan baru gunakan [config.example.yml](config.example.yml). Ubah `endpoint` menjadi alamat Worker ditambah `/api/stats`. Isi `api-key` dengan nilai rahasia yang sama persis dengan `SYNC_KEY`. Tempel hanya di panel server. Simpan dan restart.

Saat pemain online, jalankan satu per satu dari Console.

```text
mawistat check NamaPlayer
mawistat sync
mawistat status
```

Tunggu beberapa detik dan ulangi `mawistat status`. Targetnya `API OK (0)` dan `scan 0`. Status `MySQL off` wajar. Buka lagi URL pemain dari langkah 3. Pastikan `rank` berisi grup yang benar. Pemain lama yang belum online setelah pemasangan mungkin belum tercatat.

## 5. Hubungkan toko

Di [config.js](../config.js) ubah `rankCheck.url` menjadi alamat HTTPS Worker dengan akhiran `/api/stats`, tanpa parameter player. Isi `prefixBedrock` sesuai konfigurasi Floodgate. Contoh `'.'` jika nama di server terlihat sebagai `.Alex`. Gunakan null jika belum yakin. Bila Java dan Bedrock menggunakan nama sama tanpa prefix, perlu cek manual. Bila group id berbeda dengan nama produk, isi `grup` misalnya `{ vip: 'nike' }`. Sesuaikan `tanpaRank` jika grup pemain biasa berbeda dari default. Publikasikan ulang toko.

Tes dengan akun yang sudah disinkronkan. Buka profil dan keranjang. Jika rank tidak muncul, cek URL, nama, prefix, izin CORS, dan waktu server. Data lebih lama dari 30 menit diarahkan ke admin. Sinkronisasi rutin berjalan setiap 5 menit untuk pemain online. HTTP 401 menandakan kunci tidak cocok. HTTP 503 berarti binding atau secret belum benar.

**Pemeriksaan akhir.** Grup utama belum membuktikan identitas atau durasi rank. Saat menerima permintaan upgrade, periksa `lp user NamaPlayer parent info` di Console. Pastikan grup asal permanen dan cocok dengan penerima sebelum memberikan potongan. Jangan percaya nominal di chat sebagai bukti pembayaran.
