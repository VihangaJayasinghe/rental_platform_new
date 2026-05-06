# PeerRent - P2P Rental Marketplace

Welcome to the PeerRent project! This is a full-stack application consisting of a Node.js/Express backend (with Prisma and PostgreSQL) and a Next.js App Router frontend (with Tailwind CSS v4 and Zustand).

Follow this guide to get your local development environment up and running.

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed on your machine:
- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)
- A **Supabase** account (for PostgreSQL database)
- A **Cloudinary** account (for image hosting)

---

## 🚀 Getting Started

The project is split into two directories: `/backend` and `/frontend`. You will need to run both simultaneously in separate terminal windows.

### Part 1: Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the `backend` directory and add the following keys. You will need to get these values from the project owner or set up your own Supabase/Cloudinary instances for testing:
   ```env
   # Server Configuration
   PORT=3000
   
   # Supabase PostgreSQL Database
   DATABASE_URL="postgres://..."
   DIRECT_URL="postgres://..."
   
   # JWT Authentication
   JWT_SECRET="your-super-secret-key-change-this"
   
   # Cloudinary (Image Uploads)
   CLOUDINARY_CLOUD_NAME="your_cloud_name"
   CLOUDINARY_API_KEY="your_api_key"
   CLOUDINARY_API_SECRET="your_api_secret"
   ```

4. **Initialize the Database:**
   Push the Prisma schema to your database to create the necessary tables:
   ```bash
   npx prisma db push
   # OR, if using migrations:
   # npx prisma migrate dev
   ```

5. **Start the Backend Server:**
   ```bash
   npm run dev
   ```
   *The server should now be running at `http://localhost:3000`.*

---

### Part 2: Frontend Setup

1. **Open a NEW terminal window** and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env.local` file in the `frontend` directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000/api
   ```

4. **Start the Frontend Development Server:**
   ```bash
   npm run dev
   ```
   *The frontend should now be running at `http://localhost:3001`.*

---

## 🌟 Accessing the App

Once both servers are running:
1. Open your browser and go to **`http://localhost:3001`**.
2. You can create a test account, post a listing, and explore the app!

---

## 📁 Project Structure

### Backend (`/backend`)
- `src/controllers/` - API route logic (e.g., handling login, listing creation).
- `src/routes/` - Express route definitions.
- `src/middlewares/` - Auth guards and Multer (image parsing) setup.
- `src/services/` - Database interactions via Prisma.
- `prisma/schema.prisma` - The database schema definitions.

### Frontend (`/frontend`)
- `src/app/` - Next.js App Router pages (`page.tsx`, `layout.tsx`).
- `src/components/` - Reusable UI components (Navbar, ListingCard).
- `src/lib/api.ts` - Centralized fetch wrapper for backend communication.
- `src/store/` - Zustand global state management (Auth, Theme).

---

## 💡 Troubleshooting

- **CORS Errors?** Ensure the backend is running on port `3000` and the frontend on port `3001`. The backend is strictly configured to accept credentials from `http://localhost:3001`.
- **Database Connection Issues?** Double-check your `.env` `DATABASE_URL`. If you are using Supabase, ensure you have the correct connection pooling URL.
- **Images Failing to Upload?** Verify that your Cloudinary credentials in the backend `.env` are correct.
