# Technical Project Report

## Parikrama Web — Event & Registration Management System

**Document type:** Project synopsis / technical report (suitable for college submission, portfolio, or internship documentation)  
**Prepared for:** External submission  
**Date:** March 2026  

---

## 1. Executive Summary

**Parikrama Web** is a full-stack web application built to support a technical and cultural fest (**Parikrama**). The system provides a public-facing website for event discovery and team registration with payment proof submission, and a secured administrative area for organizers to manage events, review payments, and export verified participant data.

The solution separates concerns into a **React (Vite)** single-page frontend and a **Node.js (Express)** REST API backed by **MongoDB**, with cloud media storage for payment screenshots and token-based authentication for admin operations.

---

## 2. Introduction & Background

College fests typically require:

- Clear communication of event names, rules, schedules, and coordinators  
- A reliable way to collect team and participant details  
- Traceability of fee payments (e.g., UPI) via transaction references and screenshots  
- Tools for organizers to approve or reject submissions and generate reports  

This project addresses these needs through a dedicated web platform rather than ad-hoc forms and spreadsheets alone.

---

## 3. Objectives

| Objective | Description |
|------------|-------------|
| **Information delivery** | Display fest branding, schedule, sponsors, contact, and per-event detail pages |
| **Registration workflow** | Allow teams to register for a specific event with leader and member details |
| **Payment verification** | Capture transaction ID and payment screenshot; enforce uniqueness and basic validation |
| **Administration** | Secure login, view all registrations, update payment status, manage events (CRUD), export verified data |

---

## 4. Scope of the System

### 4.1 In Scope

- Public routes: home, event listing and detail (`/event/:slug`), static pages (contact, schedule, register info, sponsors)  
- Registration flow tied to event slugs (`/register/:slug`) with multipart upload for payment proof  
- Admin routes under a dedicated path (`/vairagi/...`) with JWT protection for dashboard and event management  
- REST APIs for events, registrations, and admin operations  
- Excel export of **verified** registrations for offline use  

### 4.2 Out of Scope (Typical Assumptions)

- Native mobile apps  
- Direct payment gateway integration (UPI is handled externally; app stores proof and UTR)  
- Automated fraud detection beyond duplicate UTR and duplicate team-per-event checks  

---

## 5. Technology Stack

| Layer | Technology | Role |
|-------|------------|------|
| **Frontend** | React 19, React Router, Vite | UI, routing, fast dev/build |
| **HTTP client** | Axios | API calls |
| **Icons** | Lucide React, React Icons | UI icons |
| **Backend** | Express 5 | REST API |
| **Database** | MongoDB via Mongoose | Persistent data |
| **Auth** | JSON Web Tokens (JWT), bcryptjs | Admin authentication & password hashing |
| **File upload** | Multer, Cloudinary | Payment screenshot storage |
| **Export** | ExcelJS | `.xlsx` export of verified teams |
| **Cross-origin** | CORS | Browser–API communication |

---

## 6. System Architecture

### 6.1 High-Level View

```text
[ Browser — React SPA (Vite) ]
            |
            |  HTTPS / HTTP
            v
[ Express API ] ----> [ MongoDB ]
       |
       +----> [ Cloudinary ] (payment screenshots)
```

- The **client** is a SPA; API base URL switches between local development and production hosting.  
- The **server** exposes JSON endpoints under `/api/events`, `/api/register`, and `/api/vairagi` (admin).  

### 6.2 Frontend Structure (Conceptual)

- **Pages:** Home, event detail, registration, admin login, admin dashboard, admin events  
- **Shared components:** Navbar, footers, highlights, countdown, contact, schedule, sponsors, cards, loading states  
- **Client-side protection:** Admin dashboard routes check for a stored JWT before rendering  

### 6.3 Backend Structure (Conceptual)

- **Models:** `Event`, `Registration`, `Admin`  
- **Routes:** Public event reads; registration create with upload; admin CRUD and stats behind middleware  
- **Middleware:** Authentication for admin; upload pipeline for screenshots  

---

## 7. Functional Description

### 7.1 Public Website

- **Home:** Fest branding, navigation to events and key sections  
- **Events:** List and detail views driven by API data (slug-based URLs)  
- **Registration:** Form collects team name, leader details, optional member details, amount context (derived from event fee × participant count on server), UTR/transaction ID, and payment screenshot  

### 7.2 Registration Business Rules (Server-Side)

- Validates required fields, email format, 10-digit phone, transaction ID length, and presence of screenshot  
- Prevents duplicate **transaction ID** across registrations  
- Prevents the **same team name** from registering twice for the **same** event (other events allowed)  
- Computes total amount as **fee per participant × (1 + number of members)**  

### 7.3 Admin (“Vairagi”) Panel

- **Login:** Username/password; JWT issued with configurable expiry  
- **Registrations:** List, filter-oriented stats, update payment status (`PENDING` / `VERIFIED` / `REJECTED`), delete entry if needed  
- **Events:** Create, read, update, delete events including rules, coordinators, venue, schedule text, and per-event UPI ID / QR URL for display on registration UI  
- **Export:** Download Excel workbook of all **verified** teams with columns for team, event, contacts, members, amount, UTR, and timestamp (IST)  

---

## 8. Data Model Summary

### 8.1 Event

- Identity: title, unique `slug`, fee, max team size  
- Display: department, tagline, description, schedule, duration, location, date/time, venue, team size text, rules list  
- Coordinators: faculty/student blocks and generic coordinator list  
- Payments: `upiId`, `upiQrUrl` for organizer-configured payment instructions  

### 8.2 Registration

- Links to `Event` via `eventId`; stores denormalized `eventName`  
- Team and leader fields; `teamMembers` and structured `teamMembersDetails`  
- `amount`, `transactionId` (unique), `screenshot` URL, `paymentStatus`, `createdAt`  

### 8.3 Admin

- Credentials stored with hashed passwords (bcrypt)  

---

## 9. Security & Operational Considerations

- **Admin routes** protected with JWT middleware; tokens stored client-side (localStorage) — standard for SPAs but users should be aware of XSS hygiene in production  
- **Passwords** hashed before storage  
- **CORS** enabled for API access from the deployed frontend origin  
- **Environment variables** used for secrets (e.g., DB URI, JWT secret, Cloudinary) — not committed to source control in production practice  

---

## 10. Deployment Notes

- **Frontend:** Configured for static hosting (e.g., Vite build; `vercel.json` present for SPA routing patterns)  
- **Backend:** Production API referenced in client config (e.g., Railway-hosted URL for live deployment); local development uses `http://localhost:5000`  

*(Exact hosting URLs may change; update the report if you redeploy.)*

---

## 11. Limitations & Future Enhancements

| Area | Possible enhancement |
|------|----------------------|
| Testing | Automated unit/integration tests for API and critical UI flows |
| Observability | Structured logging, error tracking (e.g., Sentry) |
| Payments | Optional gateway integration for real-time confirmation |
| Roles | Multiple admin roles with granular permissions |
| Rate limiting | API throttling on registration endpoint to reduce abuse |

---

## 12. Conclusion

Parikrama Web demonstrates a **complete event lifecycle** on the web: from marketing and information architecture to **data-backed registration**, **manual payment verification**, and **organizer tooling** including Excel export. The stack is modern, maintainable, and aligned with common industry practice for small-to-medium event management systems.

---

## Appendix A — API Overview (Conceptual)

| Method / Path | Purpose |
|---------------|---------|
| `GET /api/events` | List all events |
| `GET /api/events/:slug` | Single event by slug |
| `POST /api/register` | Create registration (multipart: screenshot) |
| `POST /api/vairagi/login` | Admin login → JWT |
| `GET /api/vairagi/registrations` | All registrations (auth) |
| `PUT /api/vairagi/status/:id` | Update payment status (auth) |
| `GET /api/vairagi/stats` | Dashboard statistics (auth) |
| `GET/POST/PUT/DELETE .../events` | Admin event CRUD (auth) |
| `GET /api/vairagi/export` | Excel export of verified teams (auth) |

---

## Appendix B — Declaration Placeholder

*I hereby declare that this report describes work done on the Parikrama Web project and that the technical details are accurate to the best of my knowledge.*

**Name:** Hrishikesh Shinde  
**Institution / Organization:** Sanjeevan group of institutions panhala  

---

*End of report*
