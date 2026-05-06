Design System & UI Specifications
1. Design Philosophy & Paradigm
Mobile-First "App" Aesthetic: The UI must feel like a native iOS/Android application on mobile screens, utilizing bottom navigation bars, horizontal scrolling pill menus, and full-width image cards.

Desktop Responsiveness: On desktop (md: and lg: breakpoints), the bottom navigation transforms into a standard top header. Grids expand to multiple columns.

Visual Hierarchy: Achieved through high-contrast typography, generous padding, and strategic use of the primary crimson color solely for calls to action (CTAs) and active states.

Shape Language: "Soft and approachable." Strict enforcement of large border radii (rounded-2xl, rounded-3xl, and rounded-full for buttons). Sharp corners are prohibited.

2. Core Color Palette (Tailwind Configuration)
AI Directive: Update tailwind.config.ts to include these exact color values. Discard any previous instructions regarding "Teal" accents.

Primary Brand Color:

primary-base: #910101 (The anchor color. Used for primary buttons, active icons, and price tags).

primary-hover: #B20A0A (Slightly lighter for interactive hover states).

primary-subtle: #FDECEE (Very light red tint. Used for secondary button backgrounds or active category pills in Light Mode).

primary-dark-subtle: #3A0808 (Dark red tint. Used for secondary button backgrounds in Dark Mode).

Light Mode (Default Theme):

bg-background: #F8F9FA (Soft off-white to reduce eye strain, replacing pure white).

bg-surface: #FFFFFF (Pure white for cards and floating elements to contrast against the off-white background).

text-primary: #111827 (Near black for headers).

text-secondary: #6B7280 (Muted gray for descriptions and placeholders).

Dark Mode (dark: variants):

dark:bg-background: #121212 (Deepest gray/black).

dark:bg-surface: #1E1E1E (Elevated dark gray for cards).

dark:text-primary: #F9FAFB (Off-white for text).

dark:text-secondary: #9CA3AF (Muted gray for descriptions).

3. Typography
Font Family: Use Inter or standard Next.js sans-serif.

Headers: Must use tight tracking (tracking-tight) and bold weights (font-bold or font-extrabold).

Body: Clean, legible, with generous line height (leading-relaxed).

4. Component Architecture (The "Soft Modern" Look)
A. Buttons & Inputs
Primary CTA Buttons: Must be fully rounded pills.

Classes: bg-primary-base text-white rounded-full py-3 px-6 shadow-lg shadow-red-900/20 transition-all hover:bg-primary-hover active:scale-95.

Search Bars & Text Inputs: Must be pill-shaped or heavily rounded, with no harsh borders. Rely on a soft background fill instead of heavy strokes.

Classes: bg-white dark:bg-[#1E1E1E] rounded-full px-5 py-3 shadow-sm focus:ring-2 focus:ring-primary-base outline-none.

B. Cards (Listings & Categories)
Listing Cards: Images must bleed to the top edges, with heavy rounding.

Classes: bg-white dark:bg-[#1E1E1E] rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)].

Images within Cards: aspect-square object-cover w-full.

Category Pills (Horizontal Scroll): Similar to the reference images, categories should sit in a horizontally scrollable row of pill-shaped buttons.

Inactive: bg-white dark:bg-gray-800 rounded-full border border-gray-100 dark:border-gray-700.

Active: bg-primary-base text-white rounded-full.

C. Navigation
Mobile (< md): Implement a sticky floating bottom navigation bar similar to the reference images.

Classes: fixed bottom-4 left-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-full shadow-2xl flex justify-around items-center py-3 z-50.

Active Icon: Colored #910101.

Desktop (>= md): The bottom navigation is hidden. Display a standard sticky top header with the logo on the left, search in the middle, and user controls on the right.

5. UI Layout Directives for Specific Pages
Home Page (/):

Top: Prominent pill-shaped search bar with an internal search icon.

Middle: Horizontally scrolling category pills (hide the scrollbar using CSS scrollbar-width: none).

Body: CSS Grid of Listing Cards (grid-cols-2 on mobile, md:grid-cols-3 lg:grid-cols-4).

Detail Page (/listings/[id]):

The primary image should dominate the top half of the mobile screen.

The "Reveal Phone Number" or "Contact" CTA must be a massive, sticky button at the bottom of the screen on mobile, ensuring it is always clickable regardless of scroll position.

6. Implementation Rules for the AI Agent
Do not use #910101 for large background areas, navbars, or footers. It is strictly an accent color for buttons, active icons, price tags, and badges.

Enforce Dark Mode gracefully. Ensure all soft shadows used in Light Mode are either removed or swapped for darker, lower-opacity shadows in Dark Mode to prevent weird glowing effects.

Animate interactions. Use Tailwind's transition-all duration-300 on buttons, links, and cards for hover effects to make the app feel premium and responsive.