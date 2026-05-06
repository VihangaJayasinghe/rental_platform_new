# PeerRent - Development Progress Log
**Date:** May 6, 2026

This document summarizes the development progress, technical decisions, and implementation strategies for the Peer-to-Peer Rental Classifieds Platform (PeerRent) from project inception to the current state.

---

## 1. Project Foundation & Database Setup (Phase 1)
**What we did:** Initialized the Node.js/Express backend, configured TypeScript, and set up Prisma ORM to connect to a Supabase PostgreSQL instance. We established a strict Controller-Service-Repository architectural pattern.
**How we did it:** We used `npx prisma init`, defined our data models (`User`, `Category`, `Listing`, `ListingImage`), and migrated them to Supabase. We utilized Supabase's IPv4 connection poolers (ports 6543 and 5432) to bypass local ISP IPv6 routing restrictions.
**Why we did it:** A robust backend foundation ensures scalability. The Controller-Service-Repository pattern separates HTTP request handling from business logic and database access, making the code testable and maintainable.

---

## 2. Secure Authentication (Phase 2)
**What we did:** Implemented a secure user registration and login system.
**How we did it:** We used `bcrypt` to hash passwords before storing them in the database. Upon login, we generate a JSON Web Token (JWT) and send it back to the client as an `httpOnly`, `Secure`, `SameSite: Strict` cookie. We also implemented `Zod` for rigorous input validation.
**Why we did it:** Security is paramount. Using HTTP-only cookies prevents Cross-Site Scripting (XSS) attacks from stealing authentication tokens, which is a significant vulnerability when storing tokens in `localStorage`.

---

## 3. Core Listing Logic & Cloudinary Integration (Phase 3 & 3.5)
**What we did:** Built the API endpoints to create and fetch listings, and integrated Cloudinary for robust image hosting.
**How we did it:** We used `multer` to accept `multipart/form-data` uploads in memory, and `streamifier` to pipe those file buffers directly to Cloudinary's upload stream. We used an atomic Prisma `$transaction` to ensure a `Listing` and its associated `ListingImages` are created in the database simultaneously.
**Why we did it:** Storing images directly in a PostgreSQL database is inefficient. Cloudinary provides optimized media delivery and transformation. Atomic transactions prevent "orphaned" data (e.g., an image saved without a listing) if the server crashes mid-request.

---

## 4. Frontend Initialization & API Wiring (Phase 4)
**What we did:** Set up the frontend application using the latest Next.js framework.
**How we did it:** We used `create-next-app` with the App Router, TypeScript, and Tailwind CSS. We enforced a premium Dark Mode aesthetic globally in `globals.css`. Crucially, we wrote a custom `fetch` wrapper (`api.ts`) configured with `credentials: 'include'`.
**Why we did it:** Next.js provides excellent performance and routing capabilities. The custom API wrapper abstracts away repetitive configuration (like stringifying JSON or attaching cookies), enforcing consistency across all backend requests while explicitly avoiding heavy third-party libraries like Axios.

---

## 5. Auth UI & Global State (Phase 5)
**What we did:** Built the visual login and registration flow and established global state management.
**How we did it:** We used `Zustand` to create a lightweight `authStore` to hold the current user's profile and authentication status. We built responsive Tailwind forms that interact with our auth API. We also updated the Express backend's CORS configuration to explicitly allow requests from the Next.js origin (`localhost:3001`) with credentials.
**Why we did it:** Zustand is simpler and requires less boilerplate than Redux or React Context. Proper CORS configuration is mandatory for cookie-based authentication between separate frontend and backend domains.

---

## 6. Marketplace UI: Browse & Post (Phase 6)
**What we did:** Built the main home page grid to view listings and a complex multi-part form to create new ones.
**How we did it:** We created a reusable `ListingCard` component. The `post-listing` form fetches available categories dynamically from the backend. When submitted, it packs text data and binary image files into a native browser `FormData` object. We also resolved a critical Node.js edge-case by hoisting `dotenv.config()` to ensure environment variables were loaded before Cloudinary was imported.
**Why we did it:** Native `FormData` is the standard way to handle mixed textual and binary data uploads. Resolving the environment variable hoisting ensures our integrations fail safely and predictably.

---

## 7. Detail Page, Lead Gen & Navigation (Phase 7)
**What we did:** Created dynamic routing for individual listings, added a global navigation bar, and implemented the core lead-generation logic.
**How we did it:** We built `app/listings/[id]/page.tsx` with a dual-pane layout featuring an image gallery and a prominent "Owner Terms" section. We implemented logic to hide the owner's phone number from guests. For authenticated users, we provided a "Reveal Phone Number" button that links directly to WhatsApp. We also added a global `Navbar` component to `layout.tsx`.
**Why we did it:** Hiding contact information behind authentication protects users from scraping bots and drives user acquisition (guests must register to contact an owner). The WhatsApp integration reduces friction, making it as easy as possible for a renter to initiate a transaction. The global Navbar drastically improves User Experience (UX) by providing persistent routing context.
