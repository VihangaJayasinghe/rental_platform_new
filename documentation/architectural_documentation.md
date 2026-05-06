System Architecture & Development Directives
1. Project Overview & Core Stack
This is a decoupled, API-first marketplace application. The architecture strictly separates the frontend UI layer from the backend business logic and database layers.

Frontend: Next.js (App Router), React, Tailwind CSS.

Backend: Node.js, Express.js.

Database: PostgreSQL (managed via Prisma ORM).

Authentication: JWT delivered strictly via httpOnly, Secure cookies.

2. Directory Structure (Monorepo)
The project is structured into two completely isolated environments within a single repository. The frontend and backend must never share direct dependencies.

Plaintext
/
├── /backend                 # Express API
│   ├── /prisma              # Database schema & migrations
│   ├── /src
│   │   ├── /controllers     # HTTP request/response handling
│   │   ├── /services        # Core business logic & database calls
│   │   ├── /routes          # Express route definitions
│   │   ├── /middlewares     # Auth verification, rate limiting, error handling
│   │   └── /utils           # Helpers, logger, etc.
│   └── package.json
├── /frontend                # Next.js Application
│   ├── /src
│   │   ├── /app             # Next.js App Router (Pages & Layouts)
│   │   ├── /components      # Reusable React components
│   │   ├── /lib             # API clients, utilities
│   │   └── /store           # Global state (Zustand)
│   └── package.json
3. Backend Directives (Express & PostgreSQL)
The backend is the sole authority on data integrity and security.

Strict Layering: Routes forward to Controllers. Controllers parse requests and call Services. Services execute Prisma queries. Never execute Prisma queries directly inside a Controller.

Authentication:

Generate JWTs upon login.

Set the JWT in the response using: res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' }).

Protect private routes using an authenticate middleware that verifies this cookie.

API Responses: Standardize all JSON responses: { success: boolean, data: object | null, error: string | null }.

Database Schema (Prisma): Enforce strict foreign key constraints between Users, Items, and Bookings. Use UUIDs for primary keys to prevent enumeration attacks.

4. Frontend Directives (Next.js)
Next.js acts purely as a rendering engine and UI server. It is NOT the backend.

No Direct DB Access: Next.js Server Components and Server Actions must never import Prisma or query PostgreSQL directly. They must make HTTP requests to the Express API.

Data Fetching: Use the native Node fetch API for all server-side requests to the Express backend. Do not use Axios.


Security Constraints:

Never attempt to read or store JWTs in localStorage. Rely entirely on the backend-provided cookies.

Sanitize all user-generated content (e.g., item descriptions) using DOMPurify before rendering.

5. AI Agent Rules of Engagement (Strict Enforcement)
When generating code for this repository, the AI must obey the following:

Do not cross the streams: If asked to create a new feature (e.g., "Add a review system"), you must write the Express route, controller, and Prisma schema in the /backend folder first. Only after the API endpoint is complete should you write the Next.js component in the /frontend folder to consume it.

No deprecated tech: Do not suggest create-react-app, Axios, or localStorage for auth.

Assume hostile inputs: Always implement validation (e.g., using Zod) on the Express backend before touching the database.

No placeholder code: Generate complete, functional code blocks. If missing context, ask for clarification rather than assuming database schema names.


Important: Use Type Script for backend insted of JS