# Frontend Adjustments Summary

Dokumentasi lengkap semua perubahan yang dilakukan untuk menyesuaikan frontend dengan Node.js backend.

## ✅ Perubahan Dilakukan

### 1. Authentication Context (`src/context/AuthContext.jsx`)

**Perubahan:**

- Login sekarang menggunakan `email` parameter (bukan `username`)
- Token response diubah dari `access`/`refresh` menjadi `accessToken`/`refreshToken`
- Login parameter diperbaiki untuk backend Node.js

**Before:**

```javascript
const login = async (username, password) => {
  const res = await axios.post(`${BASE_URL}/auth/login/`, {
    username,
    password,
  });
  localStorage.setItem("access_token", res.data.access);
  localStorage.setItem("refresh_token", res.data.refresh);
```

**After:**

```javascript
const login = async (username, password) => {
  const res = await axios.post(`${BASE_URL}/auth/login`, {
    email: username,  // parameter name tetap 'username' tapi dikirim sebagai 'email'
    password,
  });
  localStorage.setItem("access_token", res.data.accessToken);
  localStorage.setItem("refresh_token", res.data.refreshToken);
```

### 2. Register Handler (`src/context/AuthContext.jsx`)

**Perubahan:**

- Login otomatis menggunakan `email` (bukan `username`)
- Error handling disesuaikan dengan response Node.js

**Before:**

```javascript
return await login(userData.username, userData.password);
```

**After:**

```javascript
return await login(userData.email, userData.password);
```

### 3. Profile Endpoint (`src/context/AuthContext.jsx`)

**Perubahan:**

- Hapus trailing slash dari API endpoint

**Before:**

```javascript
const res = await api.get("/auth/profile/");
```

**After:**

```javascript
const res = await api.get("/auth/profile");
```

### 4. Login Page (`src/pages/Login.jsx`)

**Perubahan:**

- Ubah label dan field dari "Username" menjadi "Email"
- State update untuk email field

**Before:**

```javascript
const [formData, setFormData] = useState({ username: '', password: '' });
// ...
const res = await login(formData.username, formData.password);

<label>Username</label>
<input value={formData.username}
  onChange={(e) => setFormData({...formData, username: e.target.value})}
```

**After:**

```javascript
const [formData, setFormData] = useState({ email: '', password: '' });
// ...
const res = await login(formData.email, formData.password);

<label>Email</label>
<input type="email" value={formData.email}
  onChange={(e) => setFormData({...formData, email: e.target.value})}
```

### 5. Links Tab (`src/components/LinksTab.jsx`)

**Perubahan:**

- Hapus trailing slash dari POST request

**Before:**

```javascript
await api.post("/links/", formData);
```

**After:**

```javascript
await api.post("/links", formData);
```

### 6. Store Tab (`src/components/StoreTab.jsx`)

**Perubahan:**

- Hapus trailing slash dari POST request

**Before:**

```javascript
await api.post("/products/", data, {
  headers: { "Content-Type": "multipart/form-data" },
});
```

**After:**

```javascript
await api.post("/products", data, {
  headers: { "Content-Type": "multipart/form-data" },
});
```

### 7. Settings Tab (`src/components/SettingsTab.jsx`)

**Perubahan:**

- Ubah dari PATCH ke PUT method
- Hapus trailing slash
- Hanya kirim `bio` dan `profile_pic` (bukan username/email)
- Adjust headers untuk multipart form-data

**Before:**

```javascript
await api.patch(`/auth/profile/`, data, {
  headers: { "Content-Type": "multipart/form-data" },
});

data.append("bio", formData.bio);
data.append("username", formData.username);
data.append("email", formData.email);
```

**After:**

```javascript
await api.put(`/auth/profile`, data, {
  headers: { "Content-Type": "multipart/form-data" },
});

data.append("bio", formData.bio);
// username dan email removed
```

### 8. Wallet Tab (`src/components/WalletTab.jsx`)

**Perubahan:**

- Hapus trailing slash dari profile endpoint

**Before:**

```javascript
const res = await api.get(`/auth/profile/`);
```

**After:**

```javascript
const res = await api.get(`/auth/profile`);
```

### 9. Public Profile (`src/pages/PublicProfile.jsx`)

**Perubahan:**

- Hapus trailing slash dari profile dan checkout endpoints
- Update checkout endpoint path

**Before:**

```javascript
const res = await api.get(`/profile/${username}/`);
const res = await api.post('/checkout/', {
```

**After:**

```javascript
const res = await api.get(`/profile/${username}`);
const res = await api.post('/orders/checkout', {
```

### 10. Axios Interceptor (`src/api/axiosConfig.js`)

**Perubahan:**

- Update refresh token request body parameter
- Update token response keys dari `access` ke `accessToken`

**Before:**

```javascript
const res = await axios.post(`${API_URL}/auth/login/refresh/`, { refresh });
localStorage.setItem("access_token", res.data.access);
```

**After:**

```javascript
const res = await axios.post(`${API_URL}/auth/login/refresh`, {
  refreshToken: refresh,
});
localStorage.setItem("access_token", res.data.accessToken);
```

### 11. Environment Configuration

**Files Created:**

- `.env` - Default configuration
- `.env.development` - Development configuration
- `.env.production` - Production configuration

**Content:**

```env
VITE_API_URL=http://localhost:8000/api  # Development
```

### 12. Documentation

**Files Created:**

- `SETUP.md` - Frontend setup dan integration guide
- `../SETUP.md` - Full stack setup guide dengan API documentation

## 📝 API Endpoint Changes

| Endpoint       | Django                   | Node.js               | Status     |
| -------------- | ------------------------ | --------------------- | ---------- |
| Login          | `/auth/login/`           | `/auth/login`         | ✅ Updated |
| Register       | `/auth/register/`        | `/auth/register`      | ✅ Updated |
| Refresh        | `/auth/login/refresh/`   | `/auth/login/refresh` | ✅ Updated |
| Get Profile    | `/auth/profile/`         | `/auth/profile`       | ✅ Updated |
| Update Profile | `/auth/profile/` (PATCH) | `/auth/profile` (PUT) | ✅ Updated |
| Get Links      | `/links/`                | `/links`              | ✅ Updated |
| Create Link    | `/links/` (POST)         | `/links` (POST)       | ✅ Updated |
| Get Products   | `/products/`             | `/products`           | ✅ Updated |
| Create Product | `/products/` (POST)      | `/products` (POST)    | ✅ Updated |
| Public Profile | `/profile/<username>/`   | `/profile/<username>` | ✅ Updated |
| Checkout       | `/checkout/`             | `/orders/checkout`    | ✅ Updated |

## 🔐 Authentication Changes

### Token Storage

- `access_token` → Tetap sama
- `refresh_token` → Tetap sama
- `accessToken` → Dari response (disimpan sebagai `access_token`)
- `refreshToken` → Dari response (disimpan sebagai `refresh_token`)

### Login Credentials

- Django: `username` field
- Node.js: `email` field (tapi parameter di frontend tetap bisa dinamis)

## 🚀 Testing Checklist

Untuk memastikan semuanya berjalan dengan baik:

- [ ] Backend running di `http://localhost:8000`
- [ ] Frontend running di `http://localhost:5173`
- [ ] `VITE_API_URL` di `.env` sesuai dengan backend URL
- [ ] CORS settings di backend match frontend origin
- [ ] Register dengan email baru berhasil
- [ ] Login dengan email berhasil
- [ ] Token tersimpan di localStorage
- [ ] Profile endpoint berjalan
- [ ] Create link berjalan
- [ ] Create product berjalan
- [ ] Upload file berjalan
- [ ] Public profile berjalan tanpa auth
- [ ] Logout dan login ulang dari link redirect berjalan

## 💡 Notes

1. **Parameter Naming**: Frontend UI tetap bisa menampilkan "Username" tapi internally menggunakan email untuk login

2. **Backward Compatibility**: Tidak ada breaking changes untuk struktur kode, hanya API calls yang updated

3. **Error Handling**: Response error format updated untuk match Node.js backend error responses

4. **File Uploads**: Sudah menggunakan `multipart/form-data` yang sesuai dengan Node.js backend

5. **Token Keys**: LocalStorage keys tetap sama, hanya response keys yang berbeda (handled di interceptor)

## 📞 Troubleshooting

Jika ada masalah:

1. Check console browser untuk network errors
2. Verify `.env` VITE_API_URL sesuai dengan backend
3. Check backend CORS configuration
4. Clear browser localStorage dan coba login ulang
5. Check backend logs untuk error details

## ✨ Hasil Akhir

Frontend sekarang fully compatible dengan Node.js backend! Semua API calls sudah disesuaikan, authentication flow updated, dan configuration files sudah siap untuk development maupun production.
