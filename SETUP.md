# 🍜 Kantin Kampus - Pre-Order System

## Setup & Run Guide

Aplikasi web full-stack untuk pre-order makanan kantin kampus, menghindari antrian panjang.

**Tech Stack:** React + Vite + Tailwind (frontend) & Express.js + MongoDB + Mongoose (backend)

---

## 🛠️ Prerequisites

- **Node.js** v16+ (recommended: v18+)
- **npm** v7+
- **MongoDB Atlas** account (gratis di https://cloud.mongodb.com)
- **Git**

---

## ⚡ Quick Start (3 Langkah Mudah)

### Langkah 1: Clone Repository

```bash
git clone <repository-url>
cd kantin-kampus
```

### Langkah 2: Setup Backend

#### 2.1 Install dependencies backend

```bash
cd backend
npm install
```

#### 2.2 Setup MongoDB Atlas

1. Buka https://cloud.mongodb.com → Login/Buat akun gratis
2. Buat **Database User** (Security → Database Access):
   - Username: `kantin_user`
   - Password: (catat ini)
3. **Whitelist IP** (Security → Network Access):
   - Klik "Add IP Address" → "Add Current IP"
   - Atau gunakan `0.0.0.0/0` untuk testing
4. **Copy Connection String** (Cluster → Connect → Application):
   - Contoh: `mongodb+srv://kantin_user:PASSWORD@cluster0.abc123.mongodb.net/?appName=Cluster0`

#### 2.3 Setup file `.env`

Buat file `backend/.env`:

```env
PORT=5000
atlas_URL=mongodb+srv://kantin_user:YOUR_PASSWORD@cluster0.abc123.mongodb.net/kantin-app?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_minimal_32_karakter_untuk_security
```

**Ganti:**

- `YOUR_PASSWORD` dengan password database user
- `cluster0.abc123.mongodb.net` dengan host cluster Anda

#### 2.4 Run backend

```bash
npm run dev
```

✅ Jika berhasil:

```
Connected to MongoDB
Server running on http://localhost:5000
```

---

### Langkah 3: Setup Frontend (Terminal Baru)

#### 3.1 Install dependencies frontend

```bash
cd frontend
npm install
```

#### 3.2 Run frontend dev server

```bash
npm run dev
```

✅ Jika berhasil:

```
Local:   http://localhost:3000
```

**Buka browser ke http://localhost:3000 — Aplikasi siap! 🎉**

---

## 📱 Testing Quick Start

### Test 1: Register & Login (Seller)

1. Kunjungi http://localhost:3000
2. Klik **Register**
3. Isi:
   - Nama: Seller A
   - Email: seller@test.com
   - Password: 123456
   - Role: **Seller**
4. Klik Register → Login dengan email/password tersebut

### Test 2: Seller Tambah Menu

1. Login sebagai seller
2. Navbar → **My Menu** → **Add Menu**
3. Isi:
   - Name: Nasi Goreng
   - Price: 15000
   - Description: Nasi goreng spesial
   - Upload foto (jpg/png, max 5MB)
4. Klik **Add** ✓ Menu berhasil ditambahkan

### Test 3: Buyer Pre-Order

1. **Register & Login sebagai Buyer:**

   - Email: buyer@test.com
   - Role: **Buyer**

2. Navbar → **Menu** → Lihat menu dari seller
3. Klik **Tambah ke Keranjang**
4. Update quantity atau hapus di cart (sidebar)
5. Klik **Checkout** → Dapatkan order number (#A001, #A002, dst)
6. Klik **My Orders** → Lihat status realtime (auto-refresh 10 detik)

### Test 4: Seller Kelola Pesanan

1. Login sebagai seller
2. Navbar → **Dashboard**
3. Lihat incoming orders
4. Klik **Start Cooking** (pending → cooking)
5. Klik **Mark Ready** (cooking → ready)
6. Status auto-refresh setiap 10 detik

### Test 5: Buyer Complete Order

1. Login sebagai buyer
2. **My Orders** → Lihat status perubahan (dari seller)
3. Ketika status berubah ke **ready**
4. Klik **Selesai** → Order completed ✓

---

## 🔌 API Endpoints Summary

| Method | Path                       | Role   | Description     |
| ------ | -------------------------- | ------ | --------------- |
| POST   | /api/auth/register         | -      | Register        |
| POST   | /api/auth/login            | -      | Login           |
| GET    | /api/auth/me               | Auth   | Get user        |
| GET    | /api/menu                  | -      | All menus       |
| POST   | /api/menu                  | Seller | Create menu     |
| PUT    | /api/menu/:id              | Seller | Edit menu       |
| DELETE | /api/menu/:id              | Seller | Delete menu     |
| PATCH  | /api/menu/:id/availability | Seller | Toggle stock    |
| POST   | /api/order                 | Buyer  | Create order    |
| GET    | /api/order/my-orders       | Buyer  | My orders       |
| GET    | /api/order/incoming        | Seller | Incoming orders |
| PATCH  | /api/order/:id/status      | Seller | Update status   |
| PATCH  | /api/order/:id/complete    | Buyer  | Complete order  |

---

## 🐛 Common Issues & Fixes

### ❌ Backend Error: `querySrv ENOTFOUND _mongodb._tcp.cluster.mongodb.net`

**Solution:**

- Cek connection string di `.env` — host cluster harus sesuai Atlas
- Pastikan IP sudah di-whitelist di Atlas Network Access
- Tunggu beberapa menit setelah whitelist (MongoDB membutuhkan waktu propagasi)
- Jika masih gagal, coba jaringan lain (hotspot HP)

### ❌ Frontend Error: `Cannot POST /api/auth/register` (404)

**Solution:**

- Pastikan backend berjalan di `http://localhost:5000`
- Buka browser DevTools (F12) → Network tab → check request URL
- Cek `frontend/vite.config.js` proxy config mengarah ke backend

### ❌ Port sudah dipakai: `EADDRINUSE :::5000`

**Solution:**

- Ubah PORT di `backend/.env` ke nomor lain (5001, 5002, dst)
- Atau kill process yang pakai port 5000
- macOS/Linux: `lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9`

### ❌ Upload foto gagal

**Solution:**

- File harus image: jpg, jpeg, atau png
- File size max 5MB
- Folder `backend/uploads/` harus ada dan writable

---

## 📁 Project Structure

```
kantin-kampus/
├── backend/
│   ├── models/          (User, Menu, Order schemas)
│   ├── routes/          (auth, menu, order, upload endpoints)
│   ├── middleware/      (auth, role, upload handlers)
│   ├── uploads/         (image storage)
│   ├── server.js        (main server file)
│   ├── package.json
│   ├── .env.example
│   ├── .env             (lokasi untuk credentials — jangan commit)
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── components/  (Navbar, MenuCard, OrderCard, Cart, etc)
│   │   ├── pages/       (Landing, Login, Register, buyer/, seller/)
│   │   ├── context/     (AuthContext, CartContext)
│   │   ├── utils/       (axios instance)
│   │   ├── App.jsx      (routing)
│   │   └── main.jsx     (entry point)
│   ├── vite.config.js   (Vite config + proxy)
│   ├── tailwind.config.js
│   ├── package.json
│   ├── .gitignore
│   └── index.html
├── README.md            (ini sudah ada)
└── .git/
```

---

## 🔐 Security Best Practices

- ✅ Password di-hash bcryptjs (salt rounds: 10)
- ✅ JWT token expires 7 hari
- ✅ Routes protected dengan auth & role middleware
- ⚠️ JANGAN commit `.env` ke git (sudah di .gitignore)
- ⚠️ Production: gunakan JWT_SECRET kuat (32+ karakter)
- ⚠️ Jangan pakai `NODE_TLS_REJECT_UNAUTHORIZED=0` di production

---

## 📦 Build untuk Production

### Frontend

```bash
cd frontend
npm run build     # Hasilnya di dist/
npm run preview   # Jalankan build lokal
```

### Backend

```bash
NODE_ENV=production npm start
```

---

## 📞 FAQ

**Q: Database sudah ada data, bagaimana reset?**
A: Hapus collections di MongoDB Atlas dashboard atau drop database.

**Q: Bisa ubah port?**
A: Ya, ubah PORT di `backend/.env` dan update proxy di `frontend/vite.config.js`.

**Q: Token expired?**
A: User otomatis di-redirect ke login ketika token invalid.

**Q: Bagaimana cara backup database?**
A: MongoDB Atlas memiliki backup otomatis. Export via Atlas UI.

---

## ✨ Features Checklist

- [x] Auth (Register, Login, JWT)
- [x] Role-based access (Buyer, Seller)
- [x] Buyer: Browse menu, add to cart, checkout
- [x] Buyer: Track orders realtime
- [x] Seller: CRUD menu + upload image
- [x] Seller: View & manage incoming orders
- [x] Order status workflow (pending → cooking → ready → completed)
- [x] Auto-refresh orders setiap 10 detik
- [x] Responsive design (Tailwind CSS)
- [x] Static file serving (/uploads)

---

**Ready to go! 🚀**

_Setup guide dibuat: November 26, 2025_
