# Borrow the Future

> **Tagline:** Access anything. Own less.

Borrow the Future is a modern peer-to-peer equipment borrowing and rental marketplace connecting individuals who own quality, underused items (cameras, projectors, camping gear, workshop tools, and sports equipment) with verified neighbors who need temporary access.

---

## 1. Implemented Pages & Client Routes

All 11 required routes are built, fully functional, and navigable:

| Route | View | Description |
| :--- | :--- | :--- |
| `/` | **Homepage** | Editorial hero, multi-field search bar, 6 category cards, featured nearby items, 3-step borrow flow, owner earnings spotlight, sustainability metrics, and trust guarantee. |
| `/explore` | **Explore & Catalog** | Complete marketplace with search input, preset category filter buttons, price range slider ($15–$100), condition filter, availability filter, and 5-tier sorting. |
| `/item/:id` | **Item Details** | Multi-photo gallery, item specs, included accessories, owner profile & trust signals, pickup area, borrowing rules, contiguous date selection, and demo booking modal. |
| `/how-it-works` | **How It Works** | Dedicated borrower and lender step-by-step guides, trust & $2,500 guarantee details, interactive borrow vs. buy savings calculator, and FAQ accordion. |
| `/login` | **Sign In Screen** | Client validation, "Remember me", and instant single-click demo switchers for "Gear Owner" and "Borrower" personas. Clearly labeled as a frontend preview. |
| `/register` | **Registration Screen** | Full name, email, password, intention selection (Borrow / Lend / Both), neighborhood location, and trust agreement validation. |
| `/dashboard` | **Role-Aware Dashboard** | Toggle between **Owner View** (active listings, incoming inquiries, earnings, rating) and **Borrower View** (reservations, money saved, wishlist items). |
| `/dashboard/listings` | **Listings Management** | Complete owner inventory management. Actions to create new listing (with full modal form), edit item details, toggle availability status (Available / Paused), and delete listing. |
| `/dashboard/bookings` | **Bookings & Handovers** | Status tabs (`All`, `Pending Approval`, `Active & Upcoming`, `Completed`, `Cancelled`). Interactive actions to accept/decline requests and confirm return & release deposit. |
| `/dashboard/profile` | **Profile & Trust** | Verified credential badges (Level 3 Trust, Government ID, SMS, Email), personal bio editor, and Stripe Connect payout method status. |
| `/admin` | **Administration Shell** | Platform KPI overview (users, GMV, listings), incident and dispute moderation queue with demo resolution actions, and equipment audit table. |

---

## 2. Design System & Aesthetic Discipline

Built in alignment with the **Universal Frontend Design Constitution**:
- **Palette**: Warm off-white canvas (`#FBFBFA`), crisp white structural surfaces, deep forest-green accents (`#143628`), and charcoal typography (`#1C1917`).
- **Zero-Pill Metadata**: Tags and metadata are presented as clean unboxed text separated with `·` or `/`.
- **Top Bar Contract**: Strict 3-zone header with 1-line brand wordmark, 4 concise single-line nav links, and primary action.
- **Imagery**: High-resolution domain photography generated specifically for cameras, camping tents, projectors, and power tools.
- **Micro-Interactions**: Hover lifts, modal dialogs with escape listeners, and accessible focus states.

---

## 3. Implemented Frontend Interactions

1. **Catalog Search & Filtering**: Instant client-side filtering by query, category, maximum price slider, condition, and availability status.
2. **Interactive Date Selection & Price Calculator**: Dynamic day duration calculation, daily rate subtotal, weekly discount threshold (7+ days), service fee (12%), and refundable security deposit math.
3. **Demo Booking Request**: Modal booking confirmation that adds a real reservation record to local storage state and immediately surfaces in the dashboard.
4. **Owner Inventory Operations**:
   - Add new listing via modal form (auto-assigns category, accessories, rules, and owner).
   - Toggle status between *Available* and *Under Maintenance*.
   - Edit listing fields (rate, description, replacement value).
   - Delete listing.
5. **Wishlist / Favorites**: One-click heart toggle on cards and detail views, persisting to local storage and reflected in the dashboard.
6. **Role Switching**: Instant toggling between Borrower and Lender dashboard interfaces.
7. **Dispute Queue Actions**: Resolve and dismiss demo disputes in the administrative console.
8. **Toast Notification System**: Global non-intrusive feedback for actions.

---

## 4. Architecture & Clean Handoff Boundary

The codebase is organized cleanly for a seamless transition to a **Python FastAPI** backend and **PostgreSQL** database:

```
├── src/
│   ├── assets/images/          # Generated product & hero photography
│   ├── components/
│   │   ├── common/             # Button, FormField, PriceDisplay, StatCard, Modal, EmptyState, LoadingState
│   │   ├── layout/             # Navbar, Footer, DashboardLayout
│   │   └── marketplace/        # ItemCard, ItemGrid, SearchBar, CategoryCard, FilterSidebar, BookingPanel
│   ├── context/
│   │   └── AppContext.tsx      # Central store & client-side router abstraction
│   ├── data/
│   │   └── mockData.ts         # Realistic mock dataset (items, categories, users, bookings, disputes)
│   ├── pages/                  # 11 distinct view components
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces matching planned PostgreSQL schema
│   ├── App.tsx                 # Root router and layout container
│   ├── main.tsx                # React DOM entry point
│   └── index.css               # Tailwind CSS & Plus Jakarta Sans typography
```

### Features Awaiting Backend Integration:
- **FastAPI Endpoints**: Replace `AppContext.tsx` local storage methods with REST / OpenAPI calls:
  - `GET /api/v1/items`, `POST /api/v1/items`, `PATCH /api/v1/items/{id}`
  - `POST /api/v1/bookings`, `PATCH /api/v1/bookings/{id}/status`
  - `GET /api/v1/users/me`, `PATCH /api/v1/users/me`
- **PostgreSQL Schemas**: Tables for `users`, `items`, `bookings`, `reviews`, and `disputes` correspond 1:1 with `/src/types/index.ts`.
- **Authentication**: JWT tokens or OAuth with Google / Apple.
- **Stripe Connect & Escrow**: Replace simulated deposit holds with real Stripe payment intents and deposit pre-authorizations.
- **Real-Time Messaging**: WebSocket or server-sent events for in-app chat between borrower and owner.

---

## 5. Development & Verification

```bash
# Start Vite development server
npm run dev

# Compile TypeScript and check for type errors
npm run lint

# Production build
npm run build
```
