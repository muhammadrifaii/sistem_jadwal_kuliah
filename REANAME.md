# Sistem Jadwal Kuliah

Aplikasi mobile sederhana untuk menampilkan jadwal perkuliahan mahasiswa secara terstruktur. Dibangun menggunakan React Native (Expo) dengan data statis dan tiga teknik rendering list: `.map()`, `FlatList`, dan `SectionList`.

## Manfaat Aplikasi

1. **Ringkasan Mata Kuliah** — Melihat seluruh mata kuliah yang diambil dalam satu semester lengkap dengan kode, SKS, dan dosen pengampu.
2. **Daftar Pertemuan** — Melacak jadwal pertemuan perkuliahan per topik dan tanggal secara kronologis.
3. **Jadwal Mingguan** — Menampilkan jadwal kuliah yang dikelompokkan per hari sehingga mahasiswa mudah melihat jadwal harian.

## Cara Menjalankan

### 1. Clone atau salin proyek

```bash
cd Sistem_Jadwal_kuliah
```

### 2. Install dependencies

```bash
npm install
```

### 3. Jalankan aplikasi

```bash
npx expo start
```

### 4. Buka di perangkat

- **Android**: Scan QR code dengan aplikasi **Expo Go** dari Play Store.
- **iOS**: Scan QR code dengan kamera, lalu buka di **Expo Go** dari App Store.
- **Web**: Tekan tombol **w** di terminal untuk membuka di browser.

> Pastikan perangkat dan komputer terhubung ke jaringan WiFi yang sama.

## Teknologi

- **React Native** — Framework mobile
- **Expo** — Platform development
- **React Navigation** — Navigasi bottom tabs
- **Design System** — Foodnoms style reference (26px radius, flat design, Ember Orange accent)
