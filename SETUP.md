# Frontend Setup & Integration Guide

## Prerequisites

- Node.js (v14+)
- npm or yarn package manager
- Backend API running on `http://localhost:8000` (atau sesuai `VITE_API_URL`)

## Installation

```bash
cd mylinks_frontend
npm install
```

## Environment Configuration

Frontend sudah dikonfigurasi untuk bekerja dengan backend Node.js baru. Environment files:

- `.env` - Default API URL
- `.env.development` - Development configuration
- `.env.production` - Production configuration

### Default Configuration

API URL: `http://localhost:8000/api`

Untuk mengubah API URL, edit file `.env`:

```env
VITE_API_URL=http://localhost:8000/api
```

## Running Development Server

```bash
npm run dev
```

Frontend akan berjalan di: `http://localhost:5173`

## Building for Production

```bash
npm run build
```

Output akan di-generate di folder `dist/`

## Key Changes from Django Backend

### Authentication

**Login:**

- Menggunakan `email` (bukan `username`)
- Response: `{ accessToken, refreshToken }`

**Register:**

- Fields: `username`, `email`, `password`
- Auto-login setelah registration

### API Endpoints

Semua endpoint dihapus trailing slashes:

- ✅ `/api/auth/login` (bukan `/api/auth/login/`)
- ✅ `/api/auth/profile` (bukan `/api/auth/profile/`)
- ✅ `/api/links` (bukan `/api/links/`)
- ✅ `/api/products` (bukan `/api/products/`)
- ✅ `/api/profile/:username` (bukan `/api/profile/:username/`)

### Token Management

Tokens disimpan di localStorage:

- `access_token` - JWT access token
- `refresh_token` - JWT refresh token

Automatic token refresh terjadi saat 401 response.

### File Uploads

File uploads menggunakan `multipart/form-data`:

- Profile picture di `/auth/profile`
- Product image di `/products`

## Components Updated

### Pages

- ✅ `Login.jsx` - Sekarang menggunakan email field
- ✅ `Register.jsx` - Terkoneksi dengan backend
- ✅ `Dashboard.jsx` - Menampilkan username dari token
- ✅ `PublicProfile.jsx` - Fetch public profile tanpa auth

### Components

- ✅ `LinksTab.jsx` - CRUD links
- ✅ `StoreTab.jsx` - CRUD products dengan image upload
- ✅ `SettingsTab.jsx` - Update profile dengan picture upload
- ✅ `WalletTab.jsx` - Display user balance
- ✅ `AuthContext.jsx` - Manajemen auth state

### API Configuration

- ✅ `axiosConfig.js` - Axios instance dengan JWT interceptors

## Troubleshooting

### CORS Error

Pastikan backend punya CORS yang benar dikonfigurasi:

```javascript
// Backend CORS setting
CORS_ORIGIN=http://localhost:5173
```

### 401 Unauthorized

- Check token di localStorage
- Pastikan token belum expired
- Clear localStorage dan login ulang

### API URL Not Found

Pastikan `VITE_API_URL` sudah dikonfigurasi dengan benar di `.env`

### File Upload Error

- Check `maxFileSize` di backend
- Pastikan file format sesuai
- Gunakan `Content-Type: multipart/form-data`

## Development Tips

### Hot Module Replacement (HMR)

Frontend auto-reload saat file berubah dengan Vite.

### Debugging

- Buka DevTools (F12) untuk check network requests
- Lihat localStorage untuk token values
- Check console untuk error messages

### Mock API Response

Untuk testing tanpa backend, bisa mock axios:

```javascript
// Di axiosConfig.js
if (process.env.NODE_ENV === "development") {
  // Setup mock interceptors
}
```

## Deployment

### Frontend (Vercel/Netlify/GitHub Pages)

```bash
npm run build
# Deploy dist/ folder
```

Update `.env.production` dengan production API URL sebelum build.

### Environment Variables

Set environment variables di hosting platform:

```
VITE_API_URL=https://your-api-domain.com/api
```

## Next Steps

1. ✅ Install dependencies
2. ✅ Configure `.env` dengan API URL
3. ✅ Run `npm run dev`
4. ✅ Test login/register flow
5. ✅ Deploy ke production
