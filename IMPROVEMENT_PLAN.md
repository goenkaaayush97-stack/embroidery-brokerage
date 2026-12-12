# Embroidery Brokerage - Complete Audit, Fix & Upgrade Plan

## Current State Summary
- **Stack**: React 19 + Vite 8 (plain JS/JSX)
- **Storage**: LocalStorage with base64 images (2MB limit)
- **Currency**: INR via `Intl.NumberFormat` (floating-point issues)
- **Features**: CRUD orders, photo upload, search/filter, lightbox modal
- **Deployment**: GitHub + Netlify (live at embroidery-brokerage.netlify.app)

---

## 12-Category Improvement Plan

### 1. Modern UI/UX Redesign
**Priority**: High | **Effort**: Large

**Design System Upgrade:**
- [ ] Migrate to CSS Custom Properties design tokens (colors, spacing, typography, shadows, radius)
- [ ] Implement dark mode with `prefers-color-scheme` + manual toggle (persist to localStorage)
- [ ] Replace current palette with professional warm-craft theme (deeper contrast ratios)
- [ ] Add fluid typography scale using `clamp()`
- [ ] Create component library: Button, Input, Select, Card, Table, Modal, Toast, Badge, Avatar

**Layout & Navigation:**
- [ ] Add collapsible sidebar navigation (Dashboard, Orders, Customers, Reports, Settings)
- [ ] Implement top bar with search, notifications, user menu, theme toggle
- [ ] Responsive breakpoints: mobile (<640), tablet (640-1024), desktop (>1024)
- [ ] Add page transitions and micro-interactions (Framer Motion or CSS)

**Accessibility:**
- [ ] Full WCAG 2.1 AA compliance
- [ ] Focus management, skip links, ARIA labels
- [ ] Color contrast validation in both themes

---

### 2. Dashboard Improvements
**Priority**: High | **Effort**: Medium

**KPI Cards:**
- [ ] Total Orders (active/cancelled breakdown)
- [ ] Revenue (MTD, QTD, YTD with sparklines)
- [ ] Collected vs Pending (visual progress ring)
- [ ] Average Order Value
- [ ] Orders by Status (donut chart)
- [ ] Top 5 Customers by Revenue

**Charts (Recharts or Chart.js):**
- [ ] Revenue trend (monthly line chart)
- [ ] Payment collection rate (bar chart)
- [ ] Status distribution (pie/donut)
- [ ] Customer acquisition (area chart)
- [ ] Aging report visualization

**Quick Actions:**
- [ ] Create Order button (prominent)
- [ ] Recent orders table (last 5)
- [ ] Pending payments alert

---

### 3. Record Management Enhancements
**Priority**: High | **Effort**: Large

**Order CRUD:**
- [ ] Inline row editing (double-click cell)
- [ ] Bulk actions: status change, delete, export selected
- [ ] Duplicate order (for repeat customers)
- [ ] Order templates/presets
- [ ] Rich text design description (markdown support)

**Customer Management (New Entity):**
- [ ] Customer master list (separate page)
- [ ] Customer details: contact info, GSTIN, address, notes
- [ ] Customer order history & payment history
- [ ] Customer credit limit & aging
- [ ] Link orders to customers (foreign key)

**Advanced Features:**
- [ ] Pagination (50/100/200 per page) or virtualized list
- [ ] Column visibility toggle
- [ ] Saved filter presets
- [ ] Keyboard shortcuts (/, n for new, e for edit, del for delete)
- [ ] Undo toast for delete (5s)
- [ ] Drag-drop row reorder (priority)

---

### 4. Financial Management with Decimal Arithmetic
**Priority**: Critical | **Effort**: Medium

**Decimal Library:**
- [ ] Add `decimal.js` or `big.js` for all monetary calculations
- [ ] Replace all `Number()` math with `Decimal` operations
- [ ] Rounding: HALF_UP to 2 decimal places (paise)
- [ ] Consistent precision throughout app

**Payment Tracking:**
- [ ] Payment schedule (multiple payments per order)
- [ ] Payment modes: Cash, UPI, Bank Transfer, Cheque, Card
- [ ] Payment receipts (generate PDF)
- [ ] Partial payment workflow with due dates
- [ ] Overdue alerts & aging buckets (0-30, 31-60, 61-90, 90+)

**Reports:**
- [ ] Sales register (date range, customer, status)
- [ ] Collection report (date range, mode)
- [ ] Outstanding report with aging
- [ ] Customer statement (opening, invoices, payments, closing)
- [ ] GST-ready reports (HSN codes, tax breakdown)
- [ ] Profit margin tracking (if cost tracking added)

---

### 5. Search, Export & Import
**Priority**: High | **Effort**: Medium

**Search:**
- [ ] Global search (cmd+k) across orders, customers, designs
- [ ] Advanced filters: date range, amount range, multi-select status
- [ ] Fuzzy search for customer/design names
- [ ] Search history & saved searches

**Export:**
- [ ] CSV export (filtered view, all columns)
- [ ] Excel export (.xlsx with formatting, multiple sheets)
- [ ] PDF export (professional report layout with logo)
- [ ] Scheduled exports (email daily/weekly summary)

**Import:**
- [ ] CSV/Excel import with validation preview
- [ ] Column mapping UI
- [ ] Duplicate detection (by order ID or customer+design+date)
- [ ] Import logs & rollback
- [ ] Template download

---

### 6. Security & Data Protection
**Priority**: Critical | **Effort**: Large

**Authentication:**
- [ ] Supabase Auth or Firebase Auth (email/password + magic link)
- [ ] JWT tokens with refresh rotation
- [ ] Session management (auto-logout after inactivity)
- [ ] Password strength meter

**Authorization:**
- [ ] Roles: Owner, Manager, Staff, Viewer
- [ ] Permission matrix per feature
- [ ] Route guards & API guards

**Data Protection:**
- [ ] Encrypt localStorage (Web Crypto API + AES-GCM)
- [ ] Secure image storage (Supabase Storage or Firebase Storage)
- [ ] Data export (GDPR/PDPA compliance)
- [ ] Audit log (who changed what, when)
- [ ] Backup/restore to cloud (Supabase/Firebase)

**Security Hardening:**
- [ ] CSP headers
- [ ] XSS prevention (sanitize all inputs)
- [ ] Rate limiting on auth endpoints
- [ ] Secure headers (HSTS, X-Frame-Options, etc.)

---

### 7. Performance Optimization
**Priority**: Medium | **Effort**: Medium

**Code Splitting:**
- [ ] Route-based lazy loading (React.lazy + Suspense)
- [ ] Component-level splitting (charts, heavy modals)
- [ ] Dynamic imports for export libraries

**Rendering:**
- [ ] Virtualized table (react-window or @tanstack/react-virtual)
- [ ] Memoization (React.memo, useMemo, useCallback)
- [ ] Image optimization: WebP conversion, lazy loading, blur placeholders
- [ ] Debounced search (300ms)

**Caching:**
- [ ] React Query / TanStack Query for server state
- [ ] Service Worker for offline-first (Workbox)
- [ ] IndexedDB for large local datasets (idb)

**Bundle:**
- [ ] Analyze bundle (vite-bundle-analyzer)
- [ ] Tree-shake unused code
- [ ] Compress assets (gzip/brotli)

---

### 8. Mobile Experience & PWA
**Priority**: High | **Effort**: Medium

**PWA:**
- [ ] Web App Manifest (icons, shortcuts, theme color)
- [ ] Service Worker (offline cache, background sync)
- [ ] Install prompt (custom)
- [ ] Offline indicator & queue mutations

**Touch & Gestures:**
- [ ] Swipe actions on table rows (edit, delete, view)
- [ ] Pull-to-refresh on lists
- [ ] Touch-friendly targets (min 48px)
- [ ] Bottom sheet modals on mobile
- [ ] Native date pickers

**Responsive:**
- [ ] Card-based list view on mobile (replace table)
- [ ] Collapsible sidebar → bottom nav on mobile
- [ ] Floating action button (FAB) for new order
- [ ] Safe area insets (notch/Dynamic Island)

**Camera Integration:**
- [ ] Direct camera capture for design photos
- [ ] Image compression before upload
- [ ] EXIF orientation handling

---

### 9. Testing Strategy
**Priority**: High | **Effort**: Large

**Unit Tests (Vitest):**
- [ ] All utility functions (money, orderTotal, pendingOf, nextOrderId)
- [ ] Decimal arithmetic edge cases
- [ ] Form validation logic
- [ ] Filter/sort functions
- [ ] Date utilities

**Integration Tests:**
- [ ] Order CRUD flow
- [ ] Payment workflow
- [ ] Import/export round-trip
- [ ] Auth flows

**E2E Tests (Playwright):**
- [ ] Critical user journeys (create order, collect payment, run report)
- [ ] Mobile viewport tests
- [ ] PWA install/offline tests
- [ ] Visual regression (Chromatic or Percy)

**Test Infrastructure:**
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Coverage threshold (80% unit, 60% integration)
- [ ] Test data factories
- [ ] Mock Service Worker (MSW) for API mocking

---

### 10. Architecture & Code Quality
**Priority**: Medium | **Effort**: Medium

**State Management:**
- [ ] Migrate to Zustand or Jotai (replace useState sprawl)
- [ ] Persist middleware for localStorage sync
- [ ] DevTools integration

**Project Structure:**
```
src/
├── components/       # Reusable UI components
├── features/         # Feature-based modules
│   ├── orders/
│   ├── customers/
│   ├── reports/
│   └── settings/
├── hooks/            # Custom hooks
├── services/         # API, storage, auth
├── utils/            # Pure utilities
├── styles/           # Design system tokens
└── types/            # JSDoc types (or TypeScript migration)
```

**Developer Experience:**
- [ ] ESLint + Prettier (strict config)
- [ ] Husky pre-commit hooks
- [ ] TypeScript migration (gradual)
- [ ] Storybook for component library
- [ ] API documentation (OpenAPI/Swagger if backend added)

---

### 11. Backend & Sync (Future-Proofing)
**Priority**: Low | **Effort**: Large

**Backend Options:**
- [ ] Supabase (PostgreSQL + Auth + Storage + Realtime)
- [ ] Firebase (Firestore + Auth + Storage)
- [ ] PocketBase (single binary, self-hostable)
- [ ] Custom Node/Go API + SQLite/PostgreSQL

**Sync Strategy:**
- [ ] Optimistic UI with background sync
- [ ] Conflict resolution (last-write-wins + manual merge)
- [ ] Offline queue with retry
- [ ] Multi-device sync

---

### 12. Deployment & Operations
**Priority**: Medium | **Effort**: Small

**CI/CD:**
- [ ] GitHub Actions: lint → test → build → deploy preview → deploy prod
- [ ] Netlify/Netlify Edge Functions for auth
- [ ] Environment-specific configs
- [ ] Preview deployments for PRs

**Monitoring:**
- [ ] Error tracking (Sentry)
- [ ] Analytics (Plausible/Umami - privacy-friendly)
- [ ] Performance monitoring (web-vitals)
- [ ] Uptime monitoring

**Documentation:**
- [ ] User guide (Notion/GitBook)
- [ ] API docs (if backend)
- [ ] Runbooks for common operations
- [ ] Changelog (Keep a Changelog format)

---

## Implementation Phases

### Phase 1: Foundation (Weeks 1-2)
- Design system & dark mode
- Decimal arithmetic migration
- Project restructure + Zustand
- PWA setup
- Basic testing infrastructure

### Phase 2: Core Features (Weeks 3-5)
- Dashboard with charts
- Customer management
- Advanced order features
- Payment tracking
- Export/Import

### Phase 3: Security & Auth (Weeks 6-7)
- Authentication system
- Authorization/RBAC
- Data encryption
- Audit logging
- Cloud backup

### Phase 4: Polish & Scale (Weeks 8-10)
- Mobile optimization
- Performance tuning
- E2E test coverage
- CI/CD pipeline
- Documentation

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| LocalStorage quota (5-10MB) | High | Migrate to IndexedDB + cloud sync early |
| Floating-point money bugs | Critical | decimal.js from Day 1 |
| Image storage bloat | High | Compress + cloud storage |
| Mobile usability | High | Mobile-first design from Phase 1 |
| Data loss | Critical | Automated backup + export |
| Scope creep | Medium | Strict phase gates, user feedback loops |

---

## Success Metrics

- [ ] Lighthouse: Performance >90, Accessibility >95, Best Practices >90, SEO >90, PWA >90
- [ ] Bundle size <200KB gzipped (initial load)
- [ ] TTI <3s on 3G
- [ ] Zero critical bugs in production
- [ ] 100% core flows covered by E2E tests
- [ ] <100ms interaction latency (p95)
- [ ] Offline-functional for core read operations