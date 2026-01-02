Siap 👍
Berikut **README.md FINAL — rapi, formal, dan siap submit** sesuai **Modul Praktikum 7 WSE**.
Kamu tinggal **copy–paste** ke file `README.md` di root project.

---

```md
# Praktikum 7 – Web Service Engineering (WSE)
## Hardening RESTful API Express.js

Nama  : Taufiq Huslianur R  
NIM   : 230104040224  
Mata Kuliah : Web Service Engineering  
Dosen Pengampu : Muhayat, M.IT  
Praktikum : Week 7 – Security, Logging, and Monitoring  

---

## 📌 Deskripsi Project

Project ini merupakan lanjutan dari project UTS berupa **RESTful API Employees** menggunakan **Express.js**.  
Pada Praktikum 7 ini, API diperkuat (hardening) agar lebih aman dan siap untuk deployment dasar dengan menambahkan:

- Middleware keamanan
- Logging request
- Global error handling
- Environment variable
- Endpoint monitoring & health check

API ini menerapkan prinsip **Security & Observability** pada web service modern.

---

## 🎯 Tujuan Praktikum

1. Menerapkan middleware keamanan dasar (Helmet, CORS, Rate Limit)
2. Menambahkan logging request menggunakan Morgan
3. Menerapkan global error handling dengan response konsisten
4. Menggunakan environment variable (.env)
5. Menyediakan endpoint monitoring dan health check
6. Menjaga struktur project tetap modular dan rapi

---

## 🛠 Tools & Dependencies

- Node.js 18+
- Express.js
- helmet
- cors
- express-rate-limit
- dotenv
- morgan
- Postman (untuk testing API)

---

## 📂 Struktur Folder Project

```

src/
├── app.js
├── routes/
│   ├── employeesRoutes.js
│   └── infoRoutes.js
├── controllers/
│   └── employeeController.js
├── services/
│   └── employeeService.js
├── middlewares/
│   └── errorHandler.js
.env.example
README.md

```

---

## 🔐 Fitur Keamanan & Observability

### 1. Security Middleware
- **Helmet** → menambahkan HTTP security headers
- **CORS** → membatasi origin yang diizinkan
- **Rate Limiter** → mencegah spam / DDoS sederhana

### 2. Logging
- Menggunakan **Morgan** untuk mencatat request HTTP
- Menampilkan method, URL, status code, dan response time

### 3. Global Error Handling
- Semua error ditangani oleh satu middleware
- Response error konsisten dalam format JSON

### 4. Environment Variable
- Konfigurasi sensitif dipisahkan ke file `.env`
- Disediakan `.env.example` sebagai template

### 5. Monitoring & Health Check
- Endpoint `/api/info`
- Endpoint `/api/health`

---

## 🔗 Daftar Endpoint API

Base URL:
```

[http://localhost:3000](http://localhost:3000)

````

### Employees
| Method | Endpoint | Deskripsi |
|------|--------|----------|
| GET | /api/employees | Ambil semua data employee |
| GET | /api/employees/:id | Ambil data employee berdasarkan ID |
| POST | /api/employees | Tambah employee baru |
| PUT | /api/employees/:id | Update data employee |
| DELETE | /api/employees/:id | Hapus employee |

### Monitoring
| Method | Endpoint | Deskripsi |
|------|--------|----------|
| GET | /api/info | Informasi service API |
| GET | /api/health | Status & uptime service |
| GET | /api/info/error | Simulasi error (500) |

---

## 🧪 Pengujian API

Pengujian dilakukan menggunakan **Postman** sesuai tabel endpoint pada modul praktikum, meliputi:
- CRUD Employees
- Validasi input
- Error 404 & 500
- Monitoring endpoint

Screenshot hasil pengujian dilampirkan sebagai bukti praktikum.

---

## 🚀 Cara Menjalankan Project

1. Install dependencies:
```bash
npm install
````

2. Buat file `.env` berdasarkan `.env.example`

3. Jalankan server:

```bash
npx nodemon app.js
```

4. Akses API melalui Postman atau browser

---

## ✅ Kesimpulan

Dengan penambahan keamanan, logging, error handling, dan monitoring, RESTful API ini telah memenuhi standar **production-ready minimal** sesuai dengan modul Praktikum 7 Web Service Engineering.