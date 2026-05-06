Product Requirements Document (PRD)
Project: Peer-to-Peer Rental Classifieds Platform
Model: Lead-Generation / Digital Billboard (e.g., Craigslist, ikman.lk)

1. Product Vision & Purpose
This platform connects individuals who have underutilized goods (from small electronics to real estate) with people who need to rent them short-term.

Core Philosophy: We are a connection engine, not a broker. We do not handle the logistics, the trust verification, or the rental transactions. We provide the marketplace infrastructure for owners to advertise their goods and define their own terms, and for renters to easily contact them.

2. What We ARE Building (In Scope)
The Minimum Viable Product (MVP) is strictly limited to the following core features:

User Accounts: Standard registration/login for both owners (to post) and renters (to contact).

Listing Engine: A clean CRUD interface for users to post items.

"Owner's Terms" Field: A mandatory text block on every listing where the owner explicitly states their requirements (e.g., "Must provide National ID, 5000 Rs cash deposit, pick up in Colombo 07").

Contact Reveal System: A frictionless UI element (e.g., "Show Phone Number" or "Chat on WhatsApp") that allows logged-in renters to contact owners directly off-platform.

Search & Discovery: High-speed category browsing, keyword search, and location-based filtering.

Promoted Ads Engine (Monetization): A system where owners can pay a fee to "Boost" their listing, pinning it to the top of search results for a set duration.

3. What We Are NOT Building (Strictly OUT OF SCOPE)
AI Directives: Do not generate code, database tables, or UI components for the following features under any circumstances.

NO Booking Engine: We are not building calendar availability logic, date pickers for overlap checking, or reservation systems.

NO Rental Payments / Escrow: Do not integrate Stripe or payment gateways to handle the actual rental transactions or security deposits. Transactions happen strictly off-platform between the two users.

NO Logistics Management: We do not handle shipping, delivery integrations, or tracking.

NO Platform Liability / ID Verification: We do not automatically verify user IDs or provide insurance. Trust is negotiated strictly between the owner and the renter via the "Owner's Terms."

4. Monetization Strategy
The platform generates revenue through two specific channels:

Promoted Listings: Owners pay to boost their ads to the top of specific categories. (Payment gateway logic is strictly reserved for this feature only).

Display Ads: Dedicated spaces on the periphery of the UI for Google AdSense integration.

5. Database Schema (The "Lean" Setup)
AI Directive: Base all Prisma models strictly on this lean structure. Do not add bookings or transactions tables.

User: id, name, email, phone, password_hash, role, created_at

Category: id, name, slug

Listing: id, owner_id, category_id, title, description, price_per_day, owner_terms, location_city, is_promoted (boolean), promoted_until (datetime), status (active/hidden)

ListingImage: id, listing_id, image_url