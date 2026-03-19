# TrackA — Full-Stack Task Manager

A full-stack task management application built with **Node.js + TypeScript** (backend) and **Next.js + TypeScript** (frontend).

---

## Tech Stack

### Backend
- **Node.js** + **TypeScript** + **Express**
- **Prisma ORM** + **SQLite** (easily swappable to PostgreSQL/MySQL)
- **JWT** (Access + Refresh token rotation)
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **Helmet**, **CORS**, **rate-limiting** for security

### Frontend
- **Next.js 14** (App Router) + **TypeScript**
- **Zustand** for auth state management
- **React Hook Form** + **Zod** for form validation
- **Axios** with automatic token refresh interceptor
- **Tailwind CSS** for styling
- **Sonner** for toast notifications
- **Lucide React** for icons

---

## Project Structure

```
tracka/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma          # Database schema
│   ├── src/
│   │   ├── controllers/           # Request handlers
│   │   ├── middleware/            # Auth, error, validation middleware
│   │   ├── routes/                # Express route definitions
│   │   ├── services/              # Business logic
│   │   ├── types/                 # TypeScript types
│   │   ├── utils/                 # JWT helpers, Prisma client
│   │   ├── validators/            # express-validator chains
│   │   └── index.ts               # App entry point
│   ├── .env                       # Environment variables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── auth/login/        # Login page
    │   │   ├── auth/register/     # Register page
    │   │   └── dashboard/         # Main task dashboard
    │   ├── components/
    │   │   ├── layout/            # Navbar, AuthProvider
    │   │   └── tasks/             # TaskCard, TaskModal, Filters, etc.
    │   ├── lib/                   # API clients (axios), utilities
    │   ├── store/                 # Zustand auth store
    │   └── types/                 # Shared TypeScript types
    ├── .env.local
    └── package.json
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

---

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy and configure environment
cp .env.example .env
# Edit .env if needed (defaults work out of the box with SQLite)

# Generate Prisma client and run migrations
npx prisma generate
npx prisma migrate dev --name init

# Start development server
npm run dev
```

The API will be available at **http://localhost:4000**

---

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.local.example .env.local  # or just use the existing .env.local

# Start development server
npm run dev
```

The web app will be available at **http://localhost:3000**

---

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| POST | `/api/auth/refresh` | Refresh access token | No |
| POST | `/api/auth/logout` | Logout (revoke refresh token) | No |
| POST | `/api/auth/logout-all` | Logout all devices | Yes |
| GET  | `/api/auth/me` | Get current user | Yes |

### Tasks
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/tasks` | List tasks (paginated, filtered, searchable) | Yes |
| POST | `/api/tasks` | Create task | Yes |
| GET | `/api/tasks/:id` | Get single task | Yes |
| PATCH | `/api/tasks/:id` | Update task | Yes |
| DELETE | `/api/tasks/:id` | Delete task | Yes |
| PATCH | `/api/tasks/:id/toggle` | Toggle task completion | Yes |

### Task Query Parameters (GET /api/tasks)
| Param | Type | Description |
|-------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 10, max: 100) |
| `status` | string | Filter by `PENDING`, `IN_PROGRESS`, `COMPLETED` |
| `priority` | string | Filter by `LOW`, `MEDIUM`, `HIGH` |
| `search` | string | Search in title and description |
| `sortBy` | string | Sort field (`createdAt`, `title`, `dueDate`, `priority`) |
| `sortOrder` | string | `asc` or `desc` |

---

## Authentication Flow

```
1. Register/Login → receives { accessToken, refreshToken, user }
2. Store both tokens in localStorage
3. Every API request → Axios interceptor attaches Bearer token
4. On 401 → Axios interceptor auto-calls /auth/refresh
5. New tokens stored → original request retried
6. Logout → refreshToken revoked on server, tokens cleared locally
```

---

## Environment Variables

### Backend (.env)
```env
DATABASE_URL="file:./dev.db"
JWT_ACCESS_SECRET="change-this-in-production"
JWT_REFRESH_SECRET="change-this-in-production-too"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
PORT=4000
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

---

## Production Notes

- Replace SQLite with PostgreSQL by changing `DATABASE_URL` in `.env` and updating `provider = "postgresql"` in `schema.prisma`
- Use strong random secrets for `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET`
- Set `NODE_ENV=production`
- Consider HTTPS in production (tokens in httpOnly cookies recommended for higher security)
