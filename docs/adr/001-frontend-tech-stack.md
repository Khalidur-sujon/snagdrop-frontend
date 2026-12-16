# ADR 001: Frontend Technology Stack

---

## 1. Context & Problem Statement

SnagDrop is a digital voucher and deal redemption platform serving two distinct user experiences:

1. **Public Customer Experience (`/campaigns/[slug]`):** Customers open shared campaign links, often on mobile devices over varying network speeds to view deal details and claim voucher codes. These pages require fast initial load times and rich link previews (Open Graph metadata) when shared on social platforms.
2. **Merchant Dashboard Experience (`/dashboard/*`):** Authenticated merchants create campaigns, monitor voucher lists, and verify/redeem customer codes in real time at the point of sale. This experience requires responsive UI interactions, reliable form validation, and clear error feedback.

We need a frontend architecture and toolset that balances fast public delivery with rapid, maintainable dashboard development without introducing unnecessary bundle bloat or over-engineering for the MVP.

---

## 2. Decisions & Rationale

### 2.1 Core Framework: Next.js (App Router) + TypeScript

- **Decision:** Use **Next.js (App Router)** with strict **TypeScript**.
- **Why:** Next.js allows us to render public campaign pages on the server for fast initial paint and proper social link previews, while seamlessly handling client-side interactivity inside the merchant dashboard. TypeScript ensures end-to-end type safety aligned with our backend API contracts.
- **Trade-off:** Slightly higher architectural complexity compared to a pure client-side SPA (React + Vite), as we must clearly separate Server Components from Client Components.

### 2.2 Styling & UI Components: Tailwind CSS + shadcn/ui

- **Decision:** Use **Tailwind CSS** paired with **shadcn/ui**.
- **Why:** Unlike heavy component libraries (e.g., MUI or Ant Design) that ship large bundles and enforce rigid styling overrides, `shadcn/ui` provides accessible, production-ready primitives (dialogs, forms, tables, toasts) directly inside our codebase. Combined with Tailwind CSS, we keep the public customer pages lightweight while building the merchant dashboard rapidly.
- **Trade-off:** Requires configuring individual components as needed rather than installing a single monolithic UI package.

### 2.3 Server State & Caching: TanStack Query (React Query)

- **Decision:** Use **TanStack Query** for client-side API data fetching, caching, and mutations inside the dashboard.
- **Why:** Merchant workflows involve frequent mutations (creating campaigns, searching vouchers, redeeming codes) where UI lists and statuses must stay synchronized with the backend. TanStack Query eliminates manual loading/error boilerplate and handles cache invalidation cleanly after mutations.
- **Trade-off:** Adds an extra dependency, so we restrict its use to interactive dashboard flows rather than static public pages.

### 2.4 Client State Management: React Built-in (`useState` / `Context`)

- **Decision:** Rely on React's native state primitives (`useState`, `Context`) for global UI and auth session state; defer external libraries like Redux or Zustand.
- **Why:** Most application state in SnagDrop originates from the backend (handled by TanStack Query). Client-only state is minimal (e.g., modal visibility, active auth session). Avoiding Redux/Zustand keeps the codebase simple and prevents premature abstraction.
- **Trade-off:** If complex cross-page client state emerges in future iterations, we will introduce **Zustand** via a subsequent ADR.

### 2.5 Forms & Validation: React Hook Form + Zod

- **Decision:** Standardize all forms (Merchant Auth, Create Campaign, Voucher Redeem) on **React Hook Form** with **Zod** schema validation.
- **Why:** Minimizes unnecessary re-renders during typing and allows us to mirror backend DTO validation rules (such as trimming and normalizing voucher codes) before sending network requests.
- **Trade-off:** Requires maintaining frontend validation schemas alongside backend DTOs.

### 2.6 HTTP Client: Axios (with Interceptors)

- **Decision:** Use a centralized **Axios** instance for authenticated API communication.
- **Why:** Request and response interceptors provide a single place to attach JWT bearer tokens and globally handle `401 Unauthorized` responses (e.g., redirecting expired sessions to login).
- **Trade-off:** Native `fetch` is still preferred inside Next.js Server Components where built-in caching is beneficial.

---

## 3. Summary of Selected Stack

| Layer            | Technology                   | Primary Purpose                                            |
| :--------------- | :--------------------------- | :--------------------------------------------------------- |
| **Framework**    | Next.js (App Router)         | Hybrid SSR/CSR routing and fast public campaign delivery   |
| **Language**     | TypeScript                   | Compile-time type safety and API contract alignment        |
| **Styling & UI** | Tailwind CSS + shadcn/ui     | Lightweight styling and customizable accessible components |
| **Server State** | TanStack Query               | Caching, background refetching, and mutation lifecycle     |
| **Client State** | React `useState` / `Context` | Minimal UI and session state without boilerplate           |
| **Forms**        | React Hook Form + Zod        | Performant form handling and schema-based validation       |
| **HTTP Client**  | Axios                        | Centralized JWT injection and global error interception    |

---

## 4. Consequences

- **Positive:**
    - Fast, mobile-friendly public campaign pages with zero heavy UI framework overhead.
    - High development velocity for the merchant dashboard using composable primitives.
    - Clear separation between server data (TanStack Query) and local UI state (React state).
- **Negative / Risks to Watch:**
    - Developers must be disciplined about keeping client-side libraries (`TanStack Query`, `Axios`) out of public Server Components so public bundle sizes stay small.
