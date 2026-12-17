# Library Management System (MERN + Tailwind CSS)

A clean intermediate-level full-stack library app with:
- JWT authentication and role-based access (admin/member)
- Book catalog: search, category filter, availability, CRUD (admin)
- Borrow and return workflow with due dates
- Member dashboard and admin dashboard
- MongoDB persistence, Express REST API, React + Vite + Tailwind CSS

## 1. Requirements
Install Node.js 20+ and MongoDB Community Server, or create a free MongoDB Atlas database.

## 2. Run locally

### Backend
```bash
cd server
Copy-Item .env.example .env
# Set MONGO_URI to your MongoDB connection string and replace JWT_SECRET.
npm install
npm run dev
```
Backend runs at http://localhost:5000. Health check: http://localhost:5000/api/health

To add the 100-book catalogue, including Tamil and English comedy and story books, run this from the `server` directory:
```bash
npm run seed
```
The seed can be safely rerun; it adds missing books and does not overwrite existing books.

### Frontend (new terminal)
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open http://localhost:5173

## 3. First admin account
Register normally in the app. To promote an account to admin:
1. Open MongoDB Compass / Atlas.
2. Open database `library_management`, collection `users`.
3. Find your account and change `role` from `member` to `admin`.
4. Log out and log in again.

Do not expose a public admin-registration endpoint in a real deployment.

## 4. Main API routes
| Method | Route | Access | Purpose |
|---|---|---|---|
| POST | /api/auth/register | Public | Create member |
| POST | /api/auth/login | Public | Login |
| GET | /api/auth/me | Logged in | Current user |
| GET | /api/books | Public | Search/filter books |
| GET | /api/books/:id | Public | Book details |
| POST | /api/books | Admin | Add book |
| PUT | /api/books/:id | Admin | Update book |
| DELETE | /api/books/:id | Admin | Delete book |
| GET | /api/loans/my | Logged in | My loans |
| POST | /api/loans/:bookId/borrow | Logged in | Borrow a book |
| PATCH | /api/loans/:loanId/return | Logged in | Return a book |
| GET | /api/loans | Admin | All loans |
| GET | /api/dashboard/stats | Admin | Dashboard metrics |

## 5. Deployment overview
### Backend - Render
1. Push this project to GitHub.
2. In Render, create **New > Web Service** and select the repository.
3. Set Root Directory to `server`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel URL), `NODE_ENV=production`.
7. Deploy and copy the Render service URL.

### Frontend - Vercel
1. Import the same GitHub repository into Vercel.
2. Set Root Directory to `client`.
3. Add `VITE_API_URL` = `https://YOUR-RENDER-SERVICE.onrender.com/api`
4. Deploy.
5. In Render, set `CLIENT_URL` to your Vercel URL and redeploy.

### MongoDB Atlas
Create a free cluster, create a database user, allow your deployment IP (for learning, `0.0.0.0/0`), and copy the Node.js connection string into `MONGO_URI`. Never commit `.env` files.

## 6. Useful learning map
- `server/models`: MongoDB schemas
- `server/controllers`: business logic
- `server/routes`: API endpoints
- `server/middleware`: authentication and error handling
- `client/src/pages`: screens
- `client/src/components`: reusable UI
- `client/src/context`: login state
- `client/src/api.js`: Axios API setup

## 7. Notes
This is an educational starter project. Before real-world use, add email verification, password reset, rate limiting, audit logs, backups, stricter validation, and automated tests. The app uses a simple 14-day loan period and prevents borrowing when no copies are available.
