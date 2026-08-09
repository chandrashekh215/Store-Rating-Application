# Full-Stack Store Rating Web Application

A full-stack Store Rating Web Application featuring role-based access control (System Administrator, Normal User, Store Owner), a unified JWT login system, PostgreSQL-ready Prisma ORM backend architecture (Express.js), and a modern React + Vite + Tailwind CSS frontend interface.
<img width="2879" height="1449" alt="Screenshot 2026-08-09 132606" src="https://github.com/user-attachments/assets/6b72319a-7485-4832-a245-3fc468bab187" />
<img width="2877" height="1446" alt="Screenshot 2026-08-09 132626" src="https://github.com/user-attachments/assets/7eda097b-2fd8-4365-b24c-1f29fab9e003" />
<img width="2879" height="1450" alt="Screenshot 2026-08-09 132644" src="https://github.com/user-attachments/assets/5d335d76-5132-44a6-b1b2-240d320a10bf" />
<img width="2877" height="1446" alt="Screenshot 2026-08-09 132716" src="https://github.com/user-attachments/assets/eff6433d-55b1-41e2-9c34-71e8073dead3" />
<img width="2746" height="1442" alt="Screenshot 2026-08-09 132731" src="https://github.com/user-attachments/assets/61bb7388-99ac-4bab-9ced-1d9fd6670070" />


---

## 🌟 Key Features & Capabilities

### 1. Role-Based Permissions
- **System Administrator**:
  - Dashboard displaying aggregate metrics: Total Users, Total Stores, Total Ratings.
  - Create new users with role selection (`admin`, `normal_user`, `store_owner`).
  - Create new stores and assign store owners.
  - Filter, sort, and paginate User & Store listings by Name, Email, Address, and Role.
  - View full profile details of any user (including store average ratings for store owners).
- **Normal User**:
  - Sign up and unified login.
  - Browse registered stores with search (by Name and Address), sorting, and pagination.
  - View overall store average ratings and own submitted ratings.
  - Interactive 1–5 star rating submission and rating modification.
  - Change own account password.
- **Store Owner**:
  - Dashboard showing assigned store metrics, average rating score, and a list of raters (Customer Name, Email, Rating score, Date).
  - Change own account password.

### 2. Strict Input Validation (Enforced on Frontend & Backend)
- **Name**: Minimum 20 characters, maximum 60 characters.
- **Address**: Maximum 400 characters.
- **Password**: 8–16 characters, at least 1 uppercase letter (`A-Z`) and 1 special character.
- **Email**: RFC-compliant email address.

---

## 🚀 Default Credentials (from Seed)

| Role | Email | Password | Sample User Name |
| :--- | :--- | :--- | :--- |
| **System Admin** | `admin@storerating.com` | `Admin@12345` | System Administrator User |
| **Store Owner** | `owner1@storerating.com` | `Owner@12345` | Store Owner One Account |
| **Normal User** | `user1@storerating.com` | `User@123456` | Johnathan Alexander Smith |

---

## 🛠️ Tech Stack Architecture

- **Backend**: Node.js, Express.js (Layered architecture: `routes` → `controllers` → `services` → `models`).
- **Database / ORM**: PostgreSQL / SQLite via **Prisma ORM**.
- **Security**: JWT (`jsonwebtoken`), `bcryptjs` password hashing, `helmet`, `cors`, `express-rate-limit`.
- **Validation**: `express-validator` (backend) + custom client-side validation (frontend).
- **Frontend**: React 18 (Vite, Functional Components + Hooks), React Router v6, Axios, Tailwind CSS, Lucide Icons.

---

## 💻 Quick Start & Setup Instructions

### Prerequisites
- Node.js (v18+) & NPM (v9+)

### 1. Backend Setup & Seed

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Push database schema (creates SQLite dev.db or initializes PostgreSQL)
npx prisma db push

# Seed the database with initial admin, store owners, users, stores, and ratings
npm run seed

# Start backend server in development mode
npm run dev
# Server will run at http://localhost:5000
```

### 2. Frontend Setup & Dev Server

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
# Frontend will run at http://localhost:3000
```

---

## 📡 API Endpoint Reference Summary

### `/api/auth`
- `POST /api/auth/register` — Normal user registration
- `POST /api/auth/login` — Unified login for all roles
- `PUT /api/auth/update-password` — Authenticated password update (All Roles)

### `/api/admin` (Requires `admin` role)
- `GET /api/admin/dashboard` — Platform aggregate counts (Total Users, Total Stores, Total Ratings)
- `POST /api/admin/users` — Create User/Admin/Store Owner
- `GET /api/admin/users` — List users with filters (`name`, `email`, `address`, `role`), sorting, and pagination
- `GET /api/admin/users/:id` — Fetch user details (including store details and average rating if Store Owner)
- `POST /api/admin/stores` — Create new store with optional `owner_id`
- `GET /api/admin/stores` — List stores with filters, sorting, owner info, and average ratings

### `/api/stores` (Requires Auth)
- `GET /api/stores` — Search stores by `name` and `address`, sortable, includes overall average rating and current user's rating

### `/api/ratings` (Requires `normal_user` role)
- `POST /api/ratings` — Submit a 1–5 star rating for a store
- `PUT /api/ratings/:id` — Modify user's existing rating

### `/api/store-owner` (Requires `store_owner` role)
- `GET /api/store-owner/dashboard` — Store metrics, average rating score, and table of customer raters

---

## 📌 System Design Assumptions

1. **Standalone & PostgreSQL Support**: By default, Prisma uses a zero-dependency local SQLite file (`dev.db`) for instant execution. To connect to PostgreSQL, set `DATABASE_URL="postgresql://user:pass@localhost:5432/dbname"` in `backend/.env` and `provider = "postgresql"` in `schema.prisma`.
2. **One Rating Per User Per Store**: A unique constraint (`@@unique([user_id, store_id])`) is enforced in the database schema. Users can submit 1 rating per store and modify it at any time.
3. **Store Owner Single Ownership**: Each Store Owner can be assigned to one store at a time.
