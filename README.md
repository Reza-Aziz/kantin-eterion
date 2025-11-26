# 🍜 Kantin Kampus - Pre-Order System

Aplikasi pre-order makanan kantin kampus (frontend + backend) untuk keperluan ujian/penilaian.

## Struktur

- `backend/` - Express + Mongoose API
- `frontend/` - React (Vite) + Tailwind UI

## Cara menjalankan (dosen / reviewer)

1. Backend

```powershell
cd backend
npm install
# buat file .env berdasarkan .env.example lalu isi atlas_URL dan JWT_SECRET
npm run dev
```

Backend akan berjalan di `http://localhost:5000`.

2. Frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend akan berjalan di `http://localhost:3000` dan mem-proxy ke backend untuk `/api` dan `/uploads`.

## Catatan

- Gunakan MongoDB Atlas connection string pada `backend/.env` untuk memudahkan penilaian.
- File `uploads/` disajikan oleh backend sebagai static files.
- Token JWT disimpan di `localStorage` pada key `token`.

Jika ingin saya jalankan test basic integrasi (cek health), beritahu saya dan saya akan mencoba menjalankan server di terminal.
