# cahya.id — Irvan Cahya Nugraha (`@Cahya815`)

Portofolio editorial dengan Vite + React + TypeScript + Tailwind CSS v4, disiapkan untuk deployment serverless penuh di **Microsoft Azure Static Web Apps** + **Azure Functions v4 (TypeScript)** + **PostgreSQL (Supabase / Azure PostgreSQL)**.

---

## Arsitektur Azure

- **Frontend (`/`):** Vite static build ke folder `dist/` disajikan melalui CDN global **Azure Static Web Apps (Free)**.
- **Backend API (`/api`):** **Azure Functions v4 (Node.js 22 TypeScript)** berisi:
  - `GET /api/health` — Cek status runtime & koneksi database
  - `GET /api/guestbook` & `POST /api/guestbook` — Validasi **Zod**, sanitasi input teks, *rate limit* maks. 3 pesan/menit, dan verifikasi **GitHub Auth (`/.auth/login/github`)** via header `x-ms-client-principal`
- **Database (`api/schema.sql`):** Driver PostgreSQL ringan `pg`. Otomatis memakai `memory-preview` jika `DATABASE_URL` belum diisi (aman saat deploy pertama), dan otomatis beralih ke **Supabase** atau **Azure Database for PostgreSQL** begitu `DATABASE_URL` dipasang di Environment Variables Azure.

---

## Menjalankan Secara Lokal

### 1. Preview UI saja (Vite + fallback localStorage)
```bash
npm install
npm run dev
```

### 2. Full-Stack Lokal (Frontend + Azure Functions + Simulasi GitHub Auth)
```bash
npm install
npm --prefix api install
npm --prefix api run build
cp api/local.settings.example.json api/local.settings.json
npx @azure/static-web-apps-cli start http://localhost:3000 --run "npm run dev" --api-location api
```

---

## Langkah Deploy ke Azure Static Web Apps

1. Push perubahan terbaru ke GitHub (`Cahya815/portofolioV1`).
2. Di **Azure Portal**, buat **Static Web App** (Free Plan) → pilih repository `Cahya815/portofolioV1` branch `main`:
   - **App location:** `/`
   - **Api location:** `api`
   - **Output location:** `dist`
   *(Workflow otomatis sudah tersedia di `.github/workflows/azure-static-web-apps.yml` — cukup isi secret `AZURE_STATIC_WEB_APPS_API_TOKEN` di GitHub Settings → Secrets if deploying via workflow.)*
3. *(Opsional saat Supabase siap)* Buat project Supabase → jalankan `api/schema.sql` → masukkan `DATABASE_URL` di **Azure Portal → Static Web App → Environment variables**.
4. *(Nanti saat migrasi ke Azure Database for PostgreSQL)* Buat server PostgreSQL di Azure, jalankan `api/schema.sql`, lalu ganti nilai `DATABASE_URL` tanpa mengubah kode backend.
