
# RITAVA® 瑞活堂
## AI-Driven Development Master Plan
### Goal: Build a Production-Ready Dockerized Ecommerce System

---

# Phase 0 — Strategic Foundation

## Brand Core
- Consistency over miracle
- Clean formulation
- Modern Asian lifestyle
- Sustainable wellness
- Life Should Be Healthy & Beautiful

---

# Phase 1 — Frontend (Next.js 14 App Router)

## Task 1.1: Project Initialization
Build a Next.js 14 production-ready ecommerce frontend using App Router.
Include:
- Multi-language routing (/en, /cn, /bm)
- SEO metadata
- Minimal luxury black design
- Mobile-first responsive

## Task 1.2: Core Pages
Pages required:
- Homepage
- Product Detail Page
- Subscription Page
- FAQ Page
- Privacy Policy
- Terms & Conditions
- Success Page
- Cancel Page

## Task 1.3: Multi-language System
Implement route-based i18n with dynamic translation loading.

## Task 1.4: Product Schema SEO
Add structured data (JSON-LD Product + FAQ schema)

---

# Phase 2 — Payment & Subscription

## Task 2.1: Stripe Checkout Integration
Implement Stripe Checkout for:
- One-time payment
- Subscription payment
- MYR and SGD price switching

## Task 2.2: Stripe Webhook
Create secure webhook endpoint.
Handle:
- checkout.session.completed
- invoice.paid
- invoice.payment_failed

Store in PostgreSQL.

---

# Phase 3 — Backend (Node.js + PostgreSQL)

## Task 3.1: Backend Setup
- Express.js
- PostgreSQL
- Prisma ORM

## Task 3.2: Database Schema

Tables:
Users
Orders
Subscriptions
Products

## Task 3.3: Admin Dashboard
Build admin dashboard for:
- MRR
- Active subscribers
- Churn rate
- Revenue analytics

---

# Phase 4 — Multi-Currency & Geo Logic

Detect country by IP.
If MY → MYR
If SG → SGD
Switch Stripe price dynamically.

---

# Phase 5 — Tracking & Growth

## Task 5.1: Meta Pixel
Track:
- PageView
- AddToCart
- Purchase

## Task 5.2: TikTok Pixel
Track:
- PageView
- CompletePayment

## Task 5.3: Conversion API
Implement server-side event tracking.

---

# Phase 6 — Email & CRM

## Task 6.1: Email Confirmation
Use SendGrid or Resend API

## Task 6.2: Subscription Reminder Emails
- Payment success
- Payment failed
- Upcoming renewal

---

# Phase 7 — Dockerization

## Final Task: Docker Compose Setup

Create docker-compose.yaml

Services:
- frontend (Next.js)
- backend (Node.js)
- postgres
- nginx reverse proxy

Example structure:

version: '3.9'

services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - DATABASE_URL=postgres://postgres:password@db:5432/ritava
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
      POSTGRES_DB: ritava
    volumes:
      - pgdata:/var/lib/postgresql/data

  nginx:
    image: nginx:latest
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - frontend
      - backend

volumes:
  pgdata:

---

# Execution Order Summary

1. Setup Next.js frontend
2. Implement multi-language
3. Build product page
4. Integrate Stripe checkout
5. Setup backend & PostgreSQL
6. Implement webhook
7. Add admin dashboard
8. Add tracking pixels
9. Implement email automation
10. Dockerize entire system

---

RITAVA® — Make It Your Daily Ritual.
