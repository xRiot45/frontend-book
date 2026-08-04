# Book Manager — Frontend

Aplikasi manajemen buku (CRUD) dengan autentikasi pengguna. Frontend React + Vite + shadcn/ui.

## Prasyarat

- Node.js 20+
- pnpm
- Backend Laravel berjalan di `http://localhost:8000`

## Instalasi & Menjalankan

```bash
# Install dependensi
pnpm install

# Copy environment
cp .env.example .env  # atau gunakan .env yang sudah ada

# Jalankan dev server
pnpm dev
```

Aplikasi akan berjalan di `http://localhost:5173`.

## Environment

| Variable            | Default                     | Deskripsi            |
| ------------------- | --------------------------- | -------------------- |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Base URL API backend |

## Command

| Perintah         | Fungsi                                   |
| ---------------- | ---------------------------------------- |
| `pnpm dev`       | Vite dev server                          |
| `pnpm build`     | Build produksi (`tsc -b` + `vite build`) |
| `pnpm test`      | Jalankan unit test (Vitest)              |
| `pnpm typecheck` | Cek tipe TypeScript                      |
| `pnpm lint`      | ESLint                                   |
| `pnpm format`    | Prettier                                 |

## Stack

- React 19 + Vite 8 + TypeScript ~6
- shadcn/ui v4 (base-rhea) + Tailwind CSS v4
- react-router v7 + axios
- Dark/light mode (tekan `d` untuk toggle)

## Struktur Proyek

```
src/
├── api/            # Axios client + endpoint functions
├── contexts/       # AuthProvider + useAuth hook
├── components/     # UI components (shadcn) + auth + books + layout
├── pages/          # Halaman: login, register, books
├── types/          # TypeScript type definitions
└── lib/            # Utility (cn helper)
```
