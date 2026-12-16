# BDS AI Command Center

Dashboard privat Brain Design Studio untuk mengelola tugas dan memantau 10 agen BDS melalui Supabase.

## Status saat ini

- Dashboard web tersedia sebagai situs HTML statis di `index.html`.
- Autentikasi menggunakan Supabase Auth.
- Data dashboard dan pembuatan tugas menggunakan Supabase Edge Function `bds-ai-director`.
- Uji alur 10 agen menggunakan Edge Function `bds-ai-simulator`.
- Mode saat ini adalah **simulasi**. Belum ada panggilan ke penyedia AI eksternal dan belum ada hasil generasi AI sungguhan.
- API key OpenAI, Gemini, atau penyedia lain belum dikonfigurasi.
- Worker Cloudflare khusus belum dikonfigurasi; dashboard ini dirancang untuk diterbitkan melalui Cloudflare Pages.

## Teknologi

- HTML, CSS, dan JavaScript (ES modules)
- Supabase Auth, Database, dan Edge Functions
- Cloudflare Pages untuk hosting situs statis

## Menjalankan secara lokal

Karena halaman menggunakan JavaScript modules, jalankan melalui server HTTP lokal (bukan membuka file HTML langsung). Contoh:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Publikasi ke Cloudflare Pages

1. Di Cloudflare Dashboard, buka **Workers & Pages**.
2. Pilih **Create application** lalu pilih opsi mengimpor repositori Git.
3. Hubungkan GitHub dan pilih repositori `pembaharuan111-boop/BDS-Office`.
4. Gunakan branch produksi `main`.
5. Framework preset: **None**.
6. Build command: kosongkan (situs HTML statis, tanpa proses build).
7. Build output directory: `.` (direktori root repositori).
8. Simpan lalu jalankan deployment.

Setiap commit baru ke branch produksi dapat memicu deployment otomatis jika integrasi Git Cloudflare Pages aktif.

## Konfigurasi backend

Dashboard mengakses proyek Supabase yang dikonfigurasi di `index.html`. Pastikan:

- Proyek Supabase aktif.
- Pengguna pemilik telah dibuat di Supabase Auth.
- Edge Function `bds-ai-director` telah diterbitkan dan memiliki aksi `dashboard`, `list_agents`, dan `create_task` yang sesuai dengan antarmuka.
- Edge Function `bds-ai-simulator` telah diterbitkan dengan verifikasi JWT aktif.
- Tabel dan kebijakan akses database sudah diverifikasi.

**Keamanan:** hanya Supabase publishable/anon key yang boleh digunakan di browser. Jangan pernah menaruh `service_role`, secret key, atau kredensial privat di file frontend atau repositori. Fungsi backend harus memvalidasi token pengguna dan otorisasi pemilik.

## Catatan mode simulasi

Tombol simulasi hanya mencatat langkah koordinasi untuk 10 agen. Status berhasil pada simulasi bukan bukti bahwa model AI eksternal telah dijalankan atau menghasilkan konten. Hubungkan penyedia AI hanya setelah API key tersedia, disimpan sebagai secret di backend, dan alur keamanan diuji.

## Dukungan

Repositori ini merupakan proyek internal Brain Design Studio (BDS).
