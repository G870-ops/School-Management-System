# EduPro School Management System — Frontend

React + Vite single-page application for managing school operations across four role-based portals: **Admin**, **Teacher**, **Student**, and **Parent**.

## Key Features

- **Role-Based Portals**: Dedicated dashboards and protected routes for admins, teachers, students, and parents.
- **Academic Workflows**: Daily attendance register, homework assignments and submissions, study material library, exam scheduling, report cards, and weekly timetables.
- **Fees & Payments**: Fee invoice tracking, concessions, Stripe checkout integration, and UPI QR / UTR payment submission with admin verification.
- **Campus Operations**: Visitor QR gate passes, room/lab resource booking, leave requests, behavior badges, and school-wide notices.
- **Real-Time & Assistant Tools**: Socket.io class/broadcast chat with REST fallback, Gemini-powered quiz generator, homework helper, and academic insights.
- **Responsive Mobile & Desktop UI**: Collapsible desktop sidebar paired with a mobile top app bar, slide-over drawer, bottom navigation bar, and horizontally scrollable tables.

## Tech Stack

- React 19, React Router v7
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Axios (with JWT request interceptor and 401 session handling)
- Socket.io Client
- Recharts, Lucide React, `qrcode.react`
- Vite 8 & Oxlint

## Project Structure

```text
src/
├── api/            # Axios instance and HTTP interceptors
├── components/     # Shared UI (Sidebar, ChatRoom, AIAssistantHub, modals, etc.)
├── config/         # Environment-based API and Socket URL configuration
├── context/        # AuthContext provider
├── hooks/          # Custom React hooks
├── pages/          # Login, ProfilePage, and role-specific dashboards
└── utils/          # Currency formatting, fee helpers, and profile photo URLs
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file from `.env.example`:
   ```env
   VITE_API_BASE_URL=http://localhost:5001/api
   VITE_SOCKET_URL=http://localhost:5001
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle (`dist/`)
- `npm run lint` — Run `oxlint` across `src/`
- `npm run preview` — Preview the production build locally
