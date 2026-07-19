# RacikIn 🍲

Aplikasi mobile resep masakan rumahan — React Native (Expo) + Supabase.

Struktur fitur yang sudah dibuat:
- Onboarding, Login, Register (Supabase Auth)
- Beranda dengan kategori & pencarian resep
- Halaman kategori (Sarapan, Makan Siang, Makan Malam, Cemilan)
- Detail resep (bahan, bumbu, cara membuat)
- Tambah resep (dengan upload foto ke Supabase Storage)
- Simpan resep favorit ("Suka")
- Notifikasi
- Profil pengguna

---

## 1. Persiapan SDK & Tools (dilakukan sekali di komputer Anda)

1. **Install Node.js** (disarankan versi LTS 18 atau 20): https://nodejs.org
   Cek dengan:
   ```bash
   node -v
   npm -v
   ```
2. **Install Expo CLI** (tidak wajib global, tapi memudahkan):
   ```bash
   npm install -g expo-cli
   ```
   *(Catatan: proyek modern Expo sebenarnya menjalankan CLI lewat `npx expo`, jadi instalasi global ini opsional.)*
3. **Install aplikasi Expo Go di HP Anda:**
   - Android: cari "Expo Go" di Play Store
   - iOS: cari "Expo Go" di App Store
4. Pastikan **HP dan komputer terhubung ke jaringan WiFi yang sama**.

---

## 2. Setup Project

1. Ekstrak/salin folder `RacikIn` ini ke komputer Anda.
2. Buka terminal di folder tersebut, lalu install dependency:
   ```bash
   cd RacikIn
   npm install
   ```
3. **Penting soal versi SDK:** aplikasi Expo Go di HP Anda hanya bisa membuka proyek dengan versi Expo SDK yang sama persis. Proyek ini sudah diatur ke **SDK 54**. Kalau suatu saat Expo Go di HP Anda ter-update ke versi SDK yang lebih baru dan muncul error "Project is incompatible", jalankan:
   ```bash
   npx expo install --fix
   ```
   Perintah ini otomatis menyesuaikan semua versi package ke versi yang cocok dengan SDK yang terpasang. Setelah itu jalankan ulang `npx expo start -c`.
   Anda juga bisa cek versi SDK Expo Go di HP lewat: buka Expo Go > Profile/Settings > lihat versi SDK yang didukung.

---

## 3. Setup Supabase (Backend & Database)

1. Buat akun & project baru di https://supabase.com (gratis).
2. Setelah project dibuat, buka **Project Settings > API**, salin:
   - `Project URL`
   - `anon public key`
3. Di folder proyek, salin `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
   Lalu isi `SUPABASE_URL` dan `SUPABASE_ANON_KEY` dengan nilai dari langkah 2.
4. Buka **SQL Editor** di dashboard Supabase, buat query baru, lalu jalankan isi file `supabase/schema.sql` (ada di proyek ini). Ini akan otomatis membuat:
   - Tabel `profiles`, `recipes`, `favorites`, `notifications`
   - Row Level Security policies
   - Storage bucket `recipe-photos` untuk foto resep
5. Di **Authentication > Providers**, pastikan **Email** provider aktif (biasanya aktif secara default). Jika Anda tidak ingin verifikasi email saat testing, matikan "Confirm email" di **Authentication > Settings**.

---

## 4. Menjalankan Aplikasi & Konek ke HP

1. Jalankan Expo dev server:
   ```bash
   npx expo start
   ```
2. Terminal akan menampilkan QR code.
3. Buka aplikasi **Expo Go** di HP Anda, lalu:
   - **Android:** pilih "Scan QR Code" dari dalam Expo Go
   - **iOS:** buka aplikasi Kamera bawaan, arahkan ke QR code, lalu ketuk notifikasi yang muncul
4. Aplikasi RacikIn akan otomatis ter-build dan terbuka di HP Anda.
5. Setiap kali Anda menyimpan perubahan kode, aplikasi di HP akan otomatis refresh (Fast Refresh).

**Jika QR code tidak bisa discan** (misalnya HP & komputer beda jaringan / pakai data seluler):
```bash
npx expo start --tunnel
```
Ini menjalankan koneksi lewat tunnel sehingga tidak perlu satu WiFi yang sama (sedikit lebih lambat).

---

## 5. Struktur Folder

```
RacikIn/
├── App.js                     # Entry point
├── app.json                   # Konfigurasi Expo
├── .env                       # Kredensial Supabase (buat sendiri, jangan di-commit)
├── src/
│   ├── lib/supabase.js        # Inisialisasi client Supabase
│   ├── theme/theme.js         # Warna, spacing, tipografi
│   ├── hooks/
│   │   ├── useAuth.js         # Login, register, logout, session
│   │   ├── useRecipes.js      # CRUD resep
│   │   └── useFavorites.js    # Simpan/hapus favorit
│   ├── components/            # RecipeCard, CategoryChip, PrimaryButton
│   ├── navigation/            # RootNavigator (stack) + MainTabNavigator (tab)
│   └── screens/                # Semua layar (Splash, Login, Home, dst.)
└── supabase/schema.sql        # Skema database & RLS untuk dijalankan di Supabase
```

---

## 6. Langkah Selanjutnya yang Bisa Ditambahkan

- Reset password ("Lupa Sandi")
- Edit & hapus resep milik sendiri dari Profil
- Upload avatar profil
- Push notification asli (Expo Notifications) untuk pengganti tabel `notifications`
- Rating & ulasan resep dari pengguna lain
- Build APK/IPA produksi dengan `eas build` (https://docs.expo.dev/build/setup/)

---

## Troubleshooting Umum

| Masalah | Solusi |
|---|---|
| `Unable to resolve module @env` | Pastikan `babel.config.js` benar & restart dengan `npx expo start -c` (clear cache) |
| QR code tidak konek | Pastikan satu WiFi, atau pakai `npx expo start --tunnel` |
| Error Supabase "Invalid API key" | Cek kembali isi file `.env`, pastikan tidak ada spasi tambahan |
| Foto tidak muncul setelah upload | Pastikan bucket `recipe-photos` sudah dibuat `public` (lihat `supabase/schema.sql`) |
# App-RacikIn-MobilePrograming
