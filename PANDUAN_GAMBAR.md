# Panduan Menambahkan Gambar Peta

Berikut adalah langkah-langkah untuk memasukkan gambar peta asli Anda ke dalam website:

## 1. Siapkan File Gambar
Pastikan Anda memiliki 8 file gambar untuk peta-peta tersebut. Ubah nama file gambar Anda menjadi lebih sederhana agar mudah, contohnya:
- `peta-air-minum.jpg`
- `peta-kumuh.jpg`
- `peta-drainase.jpg`
- `peta-sanitasi.jpg`
- `peta-bangunan.jpg`
- `peta-jalan.jpg`
- `peta-kebakaran.jpg`
- `peta-sampah.jpg`
(Format bisa `.jpg`, `.png`, atau `.jpeg`)

## 2. Pindahkan ke Folder `public`
Copy/Salin semua file gambar tersebut ke dalam folder project Anda di:
`stuntify/public/`

> **Note**: Di dalam folder `public` ini sudah ada file `map-example.png`. Biarkan saja atau hapus tidak apa-apa, yang penting file baru Anda masuk ke sini.

## 3. Update Kode (Opsional)
Jika nama file Anda berbeda dengan kode yang sudah ada, Anda perlu menyesuaikannya di file `components/MapGallery.tsx`.

Cari bagian kode ini:
```tsx
const maps: MapItem[] = [
  { id: 1, title: "Akses Air Minum", category: "Infrastruktur", image: "/map-example.png" },
  { id: 2, title: "Peta Kawasan Kumuh Jabungan", category: "Kawasan", image: "/map-example.png" },
  ...
];
```

Ganti `/map-example.png` dengan nama file Anda, misalnya `/peta-air-minum.jpg`.

## Contoh:
```tsx
const maps: MapItem[] = [
  { id: 1, title: "Akses Air Minum", category: "Infrastruktur", image: "/peta-air-minum.jpg" },
  // ... dst
];
```

Setelah itu simpan file, dan website akan otomatis terupdate.
