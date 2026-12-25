# Foto kit

Unggah foto isi kit ke folder ini. Di `config.js`, cari rank yang sesuai di `ranks` lalu ubah nilai `kit`. Contoh untuk satu foto Mawi

```js
kit: 'galery/kit/mawi.webp',
```

Untuk beberapa foto, tulis nama file sesuai urutan tampilan.

```js
kit: ['galery/kit/mawi-1.png', 'galery/kit/mawi-2.webp'],
```

Nama file harus sama persis, termasuk huruf besar dan kecil. Biarkan `kit: ''` kalau belum ada foto. Kolom `foto` tetap dipakai untuk gambar produk. Promo 30 hari otomatis memakai foto dari rank asal. Publikasikan perubahan beserta file gambarnya agar terlihat di situs.
