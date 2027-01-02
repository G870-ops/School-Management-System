# EduPro — School Management Web Application (Frontend)

An installable, responsive **Progressive Web App (PWA)** built with **React 19**, **Vite 8**, and **Tailwind CSS v4** for managing school operations across four role-based portals: **Admin**, **Teacher**, **Student**, and **Parent**.

## Highlights

- **Installable Web App (PWA)**: Ships with `manifest.webmanifest`, app icons, standalone display mode, mobile safe-area support, and an in-app install prompt (`beforeinstallprompt`).
- **Security-First Service Worker (`public/sw.js`)**: Caches only static shell assets (`index.html`, manifest, icons, and static JS/CSS bundles). Never caches `/api/` routes, `/socket.io/` traffic, or any request carrying an `Authorization` header so authenticated student, fee, and user data is never persisted in browser cache storage.
- **Mobile & Desktop App Shell**: Collapsible desktop sidebar paired with a sticky mobile app bar, slide-over navigation drawer, fixed bottom navigation bar, horizontally scrollable tab strips, and `overflow-x-auto` data tables.
- **Role-Based Portals & Protected Routes**:
  - **Admin**: School onboarding (OTP), user provisioning, fee management & concessions, analytics dashboard, CSV exports, visitor gate passes, behavior badges, resource booking, and broadcast channels.
  - **Teacher**: Daily attendance register, homework & submission grading, Cloudinary study materials, exam marks publishing, weekly timetables, AI quiz generator, and student/parent chat.
  - **Student**: Homework tracking, study library, fee payment (Stripe & UPI QR/UTR), exam schedules & report cards, leave requests, and study assistant.
  - **Parent**: Linked-child academic overview, attendance tracking, fee statements & payment, report cards, school notices, and teacher chat.

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Framework | React 19, React Router v7 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React |
| Networking & Realtime | Axios (JWT interceptor + 401 auto-logout), Socket.io Client |
| Data Visualization & QR | Recharts, `qrcode.react` |
| Build & Quality | Vite 8, Oxlint |

## Project Structure

```text
Frontend/frontend/
├── public/
│   ├── app-icon.svg          # Vector app icon (any + maskable)
│   ├── favicon.svg           # Browser tab icon
│   ├── manifest.webmanifest  # PWA manifest (standalone app configuration)
│   └── sw.js                 # Security-hardened service worker (static shell only)
├── src/
│   ├── api/                  # Axios instance, bearer token & 401 interceptors
│   ├── components/           # Sidebar/mobile shell, ChatRoom, AIAssistantHub, modals
│   ├── config/               # Environment-driven API & Socket.io URLs
│   ├── context/              # AuthContext provider & session persistence
│   ├── hooks/                # Custom React hooks
│   ├── pages/                # Login, ProfilePage, and role-specific dashboards
│   └── utils/                # Currency formatting, fee helpers, profile photo URLs
├── index.html                # Viewport-fit, theme-color, Apple/Android PWA meta tags
└── package.json
```

## Environment Variables

Create a `.env` file from `.env.example`:

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Backend REST API base URL | `http://localhost:5001/api` |
| `VITE_SOCKET_URL` | Backend Socket.io server URL | `http://localhost:5001` |

## Local Development & Scripts

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle
npm run build

# Run linter
npm run lint

# Preview production build locally
npm run preview
```

## Related Repository

- **Backend API**: [School-Management-System-BACKEND](https://github.com/G870-ops/School-Management-System-BACKEND)
