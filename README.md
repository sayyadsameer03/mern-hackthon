# mernback - Backend Boilerplate

This is a ready-to-use backend boilerplate for the Online Event Booking System hackathon.

## Quick start
1. Copy files into a folder named `mernback`.
2. Create `.env` from `.env.example` and set your DATABASE_URL and JWT_SECRET.
3. Install deps: `npm install`.
4. Generate Prisma client: `npm run prisma:generate`.
5. Run migrations (first time): `npm run prisma:migrate`.
6. Start dev server: `npm run dev`.

Routes:
- `POST /api/auth/register` → register
- `POST /api/auth/login` → login
- `GET /api/events` → list events
- `POST /api/events` (admin) → create event
- `GET /api/events/:id/seats` → seats for event
- `POST /api/bookings` → create booking
- `GET /api/bookings/my` → user bookings
